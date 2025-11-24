import { getCache, setCache } from "../redis.js";
import {
  fetchPokemonPage,
  fetchPokemonById,
  PokemonNotFoundError,
} from "../pokemonService.js";
import { GraphQLError } from "graphql";

export const resolvers = {
  Query: {
    pokemonPage: async (_, { pagenum }) => {
      if (typeof pagenum !== "number" || isNaN(pagenum))
        throw new GraphQLError("Page number must be a valid number", {
          extensions: { code: "BAD_USER_INPUT" },
          http: { status: 400 },
        });
      if (pagenum < 0)
        throw new GraphQLError("Page number must be non-negative", {
          extensions: { code: "BAD_USER_INPUT" },
          http: { status: 400 },
        });
      const cacheKey = `pokemon:page:${pagenum}`;
      try {
        console.log(`Checking cache for page ${pagenum}...`);
        const cachedData = await getCache(cacheKey);
        if (cachedData) {
          console.log(`Cache hit for page ${pagenum}`);
          return cachedData;
        }
        console.log(`Cache miss for page ${pagenum}, fetching from API...`);
        const data = await fetchPokemonPage(pagenum);
        if (data.results.length === 0 && pagenum > 0) {
          throw new GraphQLError("Page not found", {
            extensions: { code: "NOT_FOUND" },
            http: { status: 404 },
          });
        }
        await setCache(cacheKey, data, 3600);
        console.log(`Cached page ${pagenum}`);
        return data;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError(
          error.message || "Failed to fetch Pokemon page",
          {
            extensions: { code: "INTERNAL_SERVER_ERROR" },
            http: { status: 500 },
          }
        );
      }
    },

    pokemon: async (_, { id }) => {
      if (typeof id !== "number" || isNaN(id))
        throw new GraphQLError("Pokemon ID must be a valid number", {
          extensions: { code: "BAD_USER_INPUT" },
          http: { status: 400 },
        });
      if (id < 1)
        throw new GraphQLError("Pokemon ID must be positive", {
          extensions: { code: "BAD_USER_INPUT" },
          http: { status: 400 },
        });
      const cacheKey = `pokemon:detail:${id}`;
      try {
        console.log(`Checking cache for Pokemon ${id}...`);
        const cachedData = await getCache(cacheKey);
        if (cachedData) {
          console.log(`Cache hit for Pokemon ${id}`);
          return cachedData;
        }
        console.log(`Cache miss for Pokemon ${id}, fetching from API...`);
        const data = await fetchPokemonById(id);
        await setCache(cacheKey, data, 3600);
        console.log(`Cached Pokemon ${id}`);
        return data;
      } catch (error) {
        if (error instanceof PokemonNotFoundError)
          throw new GraphQLError(`Pokemon with ID ${id} not found`, {
            extensions: {
              code: "NOT_FOUND",
              http: { status: 404 },
            },
          });
        throw new GraphQLError(
          error.message || "Failed to fetch Pokemon details",
          {
            extensions: { code: "INTERNAL_SERVER_ERROR" },
            http: { status: 500 },
          }
        );
      }
    },
  },
};
