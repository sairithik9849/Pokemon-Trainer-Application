import axios from "axios";

const POKEAPI_GRAPHQL_ENDPOINT = "https://graphql.pokeapi.co/v1beta2";

const extractBestSprite = (spritesData) => {
  if (!spritesData) return { sprite: null, officialArtwork: null };
  const sprites =
    typeof spritesData === "string" ? JSON.parse(spritesData) : spritesData;
  const officialArtwork =
    sprites.other?.["official-artwork"]?.front_default || null;
  const fallbackSprite = sprites.front_default || null;
  return {
    sprite: fallbackSprite,
    officialArtwork: officialArtwork,
  };
};

export class PokemonNotFoundError extends Error {
  constructor(id) {
    super(`Pokemon with ID ${id} not found`);
    this.name = 'PokemonNotFoundError';
    this.pokemonId = id;
  }
}

export async function fetchPokemonPage(pagenum) {
  const limit = 20;
  const offset = pagenum * limit;
  const query = `
    query getPokemonPage($limit: Int!, $offset: Int!) {
      pokemon: pokemon(limit: $limit, offset: $offset, order_by: { id: asc }) {
        id
        name
        pokemonsprites {
          sprites
        }
      }
      pokemon_aggregate: pokemon_aggregate {
        aggregate {
          count
        }
      }
    }
  `;
  const variables = {
    limit,
    offset,
  };
  try {
    const response = await axios.post(
      POKEAPI_GRAPHQL_ENDPOINT,
      {
        query,
        variables,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (response.data.errors)
      throw new Error(`GraphQL Error: ${response.data.errors[0].message}`);
    if (!response.data.data) throw new Error("No data returned from GraphQL");
    const data = response.data.data;
    const totalCount = data.pokemon_aggregate.aggregate.count;
    const results = data.pokemon.map((p) => {
      const spritesData = p.pokemonsprites[0]?.sprites || null;
      const { sprite, officialArtwork } = extractBestSprite(spritesData);
      return {
        id: p.id,
        name: p.name,
        url: `https://pokeapi.co/api/v2/pokemon/${p.id}/`,
        sprite: sprite,
        officialArtwork: officialArtwork,
      };
    });
    return {
      results,
      count: totalCount,
      hasNext: offset + limit < totalCount,
      hasPrevious: pagenum > 0,
    };
  } catch (error) {
    console.error("Error fetching Pokemon page from GraphQL:", error);
    throw new Error("Failed to fetch Pokemon page");
  }
}

export async function fetchPokemonById(id) {
  const query = `
    query getPokemonById($id: Int!) {
      pokemon(where: { id: { _eq: $id } }, limit: 1) {
        id
        name
        height
        weight
        base_experience
        pokemontypes {
          slot
          type {
            name
          }
        }
        pokemonabilities {
          is_hidden
          slot
          ability {
            name
          }
        }
        pokemonstats {
          base_stat
          effort
          stat {
            name
          }
        }
        pokemonsprites {
          sprites
        }
        pokemonspecy {
          name
        }
      }
    }
  `;

  const variables = { id };

  try {
    const response = await axios.post(
      POKEAPI_GRAPHQL_ENDPOINT,
      {
        query,
        variables,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data.data;
    if (!data.pokemon || data.pokemon.length === 0)
      throw new PokemonNotFoundError(id);
    const p = data.pokemon[0];
    const spritesData = p.pokemonsprites[0]?.sprites || null;

    return {
      id: p.id,
      name: p.name,
      height: p.height,
      weight: p.weight,
      base_experience: p.base_experience,
      types: p.pokemontypes.map((t) => ({
        slot: t.slot,
        type: {
          name: t.type.name,
          url: `https://pokeapi.co/api/v2/type/${t.type.name}/`,
        },
      })),
      abilities: p.pokemonabilities.map((a) => ({
        ability: {
          name: a.ability.name,
          url: `https://pokeapi.co/api/v2/ability/${a.ability.name}/`,
        },
        is_hidden: a.is_hidden,
        slot: a.slot,
      })),
      stats: p.pokemonstats.map((s) => ({
        base_stat: s.base_stat,
        effort: s.effort,
        stat: {
          name: s.stat.name,
          url: `https://pokeapi.co/api/v2/stat/${s.stat.name}/`,
        },
      })),
      sprites: {
        front_default: spritesData.front_default || null,
        front_shiny: spritesData.front_shiny || null,
        back_default: spritesData.back_default || null,
        back_shiny: spritesData.back_shiny || null,
        other: {
          official_artwork: {
            front_default:
              spritesData.other?.["official-artwork"]?.front_default || null,
            front_shiny:
              spritesData.other?.["official-artwork"]?.front_shiny || null,
          },
        },
      },
      species: {
        name: p.pokemonspecy.name,
        url: `https://pokeapi.co/api/v2/pokemon-species/${p.id}/`,
      },
    };
  } catch (error) {
    if (error instanceof PokemonNotFoundError) throw error;
    throw new Error("Failed to fetch Pokemon details");
  }
}
