import { gql } from '@apollo/client';

export const typeDefs = gql`
  type Song {
    id: ID!
    title: String!
    slug: String!
    duration: Int
    genre: String
    mood: [String!]
    audioUrl: String
    coverArt: Image
    persona: Persona!
    lyrics: String
    tags: [String!]
    releaseDate: String
    bpm: Int
    key: String
    stats: SongStats
  }

  type Persona {
    id: ID!
    name: String!
    slug: String!
    bio: String
    voiceCharacteristics: [String!]
    profileImage: Image
    bannerImage: Image
    primaryGenre: String
    socialLinks: SocialLinks
    songs: [Song!]
    featuredSong: Song
  }

  type SongStats {
    totalPlays: Int!
    totalDownloads: Int!
    totalLikes: Int!
    totalShares: Int!
    averageCompletionRate: Float!
    lastPlayedAt: String
  }

  type Image {
    url: String!
    alt: String
    hotspot: Hotspot
  }

  type Hotspot {
    x: Float!
    y: Float!
  }

  type SocialLinks {
    twitter: String
    instagram: String
    spotify: String
    youtube: String
    youtubeMusic: String
  }

  type AnalyticsEvent {
    id: ID!
    song: Song!
    eventType: EventType!
    timestamp: String!
    durationPlayed: Int
    completionRate: Float
  }

  enum EventType {
    PLAY
    DOWNLOAD
    SKIP
    LIKE
    SHARE
    ADD_TO_PLAYLIST
  }

  type Query {
    songs(limit: Int, offset: Int, genre: String, mood: String): [Song!]!
    song(id: ID, slug: String): Song
    personas(limit: Int, offset: Int): [Persona!]!
    persona(id: ID, slug: String): Persona
    searchSongs(query: String!): [Song!]!
    featuredSongs: [Song!]!
    songStats(songId: ID!): SongStats
    trendingSongs(limit: Int = 10): [Song!]!
  }

  type Mutation {
    trackPlay(songId: ID!, sessionId: String!, durationPlayed: Int!): Boolean!
    trackDownload(songId: ID!, sessionId: String!): Boolean!
    trackLike(songId: ID!, sessionId: String!): Boolean!
    trackShare(songId: ID!, sessionId: String!): Boolean!
  }

  type Subscription {
    songPlayed: Song!
    newSongAdded: Song!
  }
`; 