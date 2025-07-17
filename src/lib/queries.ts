import { gql } from '@apollo/client';

export const GET_SONGS = gql`
  query GetSongs($limit: Int, $offset: Int) {
    allSong(limit: $limit, offset: $offset) {
      _id
      title
      slug { current }
      sunoId
      audioFile {
        asset {
          url
        }
      }
      coverArt {
        asset {
          url
        }
        hotspot {
          x
          y
        }
      }
      duration
      genre
      mood
      persona {
        _id
        name
        slug { current }
        profileImage {
          asset {
            url
          }
        }
      }
      syncStatus
      lyrics
      tags
      isPublic
      releaseDate
      bpm
      key
    }
  }
`;

export const GET_SONG = gql`
  query GetSong($id: ID, $slug: String) {
    song(id: $id, slug: $slug) {
      _id
      title
      slug { current }
      sunoId
      audioFile {
        asset {
          url
        }
      }
      coverArt {
        asset {
          url
        }
        hotspot {
          x
          y
        }
      }
      duration
      genre
      mood
      persona {
        _id
        name
        slug { current }
        bio
        profileImage {
          asset {
            url
          }
        }
        bannerImage {
          asset {
            url
          }
        }
        socialLinks {
          twitter
          instagram
          spotify
          youtube
        }
      }
      lyrics
      tags
      releaseDate
      bpm
      key
    }
  }
`;

export const GET_PERSONAS = gql`
  query GetPersonas($limit: Int, $offset: Int) {
    allPersona(limit: $limit, offset: $offset) {
      _id
      name
      slug { current }
      bio
      voiceCharacteristics
      profileImage {
        asset {
          url
        }
        hotspot {
          x
          y
        }
      }
      bannerImage {
        asset {
          url
        }
        hotspot {
          x
          y
        }
      }
      primaryGenre
      socialLinks {
        twitter
        instagram
        spotify
        youtube
      }
      isActive
      featuredSong {
        _id
        title
        slug { current }
        coverArt {
          asset {
            url
          }
        }
      }
    }
  }
`;

export const GET_PERSONA_WITH_SONGS = gql`
  query GetPersonaWithSongs($id: ID, $slug: String) {
    persona(id: $id, slug: $slug) {
      _id
      name
      slug { current }
      bio
      voiceCharacteristics
      primaryGenre
      profileImage {
        asset {
          url
        }
        hotspot {
          x
          y
        }
      }
      bannerImage {
        asset {
          url
        }
        hotspot {
          x
          y
        }
      }
      socialLinks {
        twitter
        instagram
        spotify
        youtube
      }
      songs {
        _id
        title
        slug { current }
        duration
        genre
        mood
        audioFile {
          asset {
            url
          }
        }
        coverArt {
          asset {
            url
          }
        }
        releaseDate
      }
      featuredSong {
        _id
        title
        slug { current }
        coverArt {
          asset {
            url
          }
        }
      }
    }
  }
`;

export const SEARCH_SONGS = gql`
  query SearchSongs($query: String!) {
    searchSongs(query: $query) {
      id
      title
      slug
      duration
      genre
      audioUrl
      coverArt {
        url
        alt
      }
      persona {
        id
        name
        slug
        profileImage {
          url
        }
      }
      tags
      releaseDate
    }
  }
`;

export const GET_FEATURED_SONGS = gql`
  query GetFeaturedSongs {
    featuredSongs {
      id
      title
      slug
      duration
      genre
      mood
      audioUrl
      coverArt {
        url
        alt
      }
      persona {
        id
        name
        slug
        profileImage {
          url
        }
      }
      stats {
        totalPlays
        totalLikes
      }
    }
  }
`;

export const GET_TRENDING_SONGS = gql`
  query GetTrendingSongs($limit: Int) {
    trendingSongs(limit: $limit) {
      id
      title
      slug
      duration
      genre
      audioUrl
      coverArt {
        url
        alt
      }
      persona {
        id
        name
        slug
        profileImage {
          url
        }
      }
      stats {
        totalPlays
        totalLikes
      }
    }
  }
`;

export const TRACK_PLAY = gql`
  mutation TrackPlay($songId: ID!, $sessionId: String!, $durationPlayed: Int!) {
    trackPlay(songId: $songId, sessionId: $sessionId, durationPlayed: $durationPlayed)
  }
`;

export const TRACK_DOWNLOAD = gql`
  mutation TrackDownload($songId: ID!, $sessionId: String!) {
    trackDownload(songId: $songId, sessionId: $sessionId)
  }
`;

export const TRACK_LIKE = gql`
  mutation TrackLike($songId: ID!, $sessionId: String!) {
    trackLike(songId: $songId, sessionId: $sessionId)
  }
`;

export const TRACK_SHARE = gql`
  mutation TrackShare($songId: ID!, $sessionId: String!) {
    trackShare(songId: $songId, sessionId: $sessionId)
  }
`; 