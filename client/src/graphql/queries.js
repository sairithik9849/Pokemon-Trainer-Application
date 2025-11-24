import { gql } from "@apollo/client";

export const GET_POKEMON_PAGE = gql`
  query GetPokemonPage($pagenum: Int!) {
    pokemonPage(pagenum: $pagenum) {
      results {
        id
        name
        url
        sprite
        officialArtwork
      }
      count
      hasNext
      hasPrevious
    }
  }
`;

export const GET_POKEMON = gql`
  query GetPokemon($id: Int!) {
    pokemon(id: $id) {
      id
      name
      height
      weight
      base_experience
      types {
        slot
        type {
          name
          url
        }
      }
      abilities {
        ability {
          name
          url
        }
        is_hidden
        slot
      }
      stats {
        base_stat
        effort
        stat {
          name
          url
        }
      }
      sprites {
        front_default
        front_shiny
        back_default
        back_shiny
        other {
          official_artwork {
            front_default
            front_shiny
          }
        }
      }
      species {
        name
        url
      }
    }
  }
`;
