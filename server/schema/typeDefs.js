export const typeDefs = `#graphql
  type Query {
    pokemonPage(pagenum: Int!): PokemonPage
    pokemon(id: Int!): PokemonDetail
  }

  type PokemonPage {
    results: [Pokemon!]!
    count: Int!
    hasNext: Boolean!
    hasPrevious: Boolean!
  }

  type Pokemon {
    id: Int!
    name: String!
    url: String!
    sprite: String
    officialArtwork: String
  }

  type PokemonDetail {
    id: Int!
    name: String!
    height: Int!
    weight: Int!
    base_experience: Int
    types: [PokemonType!]!
    abilities: [PokemonAbility!]!
    stats: [PokemonStat!]!
    sprites: Sprites!
    species: Species!
  }

  type PokemonType {
    slot: Int!
    type: TypeInfo!
  }

  type TypeInfo {
    name: String!
    url: String!
  }

  type PokemonAbility {
    ability: AbilityInfo!
    is_hidden: Boolean!
    slot: Int!
  }

  type AbilityInfo {
    name: String!
    url: String!
  }

  type PokemonStat {
    base_stat: Int!
    effort: Int!
    stat: StatInfo!
  }

  type StatInfo {
    name: String!
    url: String!
  }

  type Sprites {
    front_default: String
    front_shiny: String
    back_default: String
    back_shiny: String
    other: OtherSprites
  }

  type OtherSprites {
    official_artwork: OfficialArtwork
  }

  type OfficialArtwork {
    front_default: String
    front_shiny: String
  }

  type Species {
    name: String!
    url: String!
  }
`;