import { gql } from '@apollo/client';

export const GET_SONGS = gql`
  query GetSongs($limit: Int, $offset: Int) {
    allSong(limit: $limit, offset: $offset) {
      _id
      title
      slug { current }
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
        bioRaw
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
          youtubeMusic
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
      bioRaw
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
        youtubeMusic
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

export const GET_PERSONAS_FOR_HOMEPAGE = gql`
  query GetPersonasForHomepage($limit: Int, $offset: Int) {
    allPersona(limit: $limit, offset: $offset) {
      _id
      name
      slug { current }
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
        youtubeMusic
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
  query GetPersonaWithSongs($slug: String) {
    allPersona(where: { slug: { current: { eq: $slug } } }) {
      _id
      name
      slug { current }
      bioRaw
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
        youtubeMusic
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
    allSong(where: { persona: { slug: { current: { eq: $slug } } } }) {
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
  }
`;

export const SEARCH_SONGS = gql`
  query SearchSongs($query: String!) {
    searchSongs(query: $query) {
      id
      title
      slug { current }
      duration
      genre
      coverArt {
        asset {
          url
        }
      }
      persona {
        name
      }
      tags
      releaseDate
    }
  }
`;

export const GET_FEATURED_SONGS = gql`
  query GetFeaturedSongs {
    allSong(where: { isFeatured: { eq: true }, isPublic: { eq: true } }) {
      _id
      title
      slug {
        current
      }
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
        slug {
          current
        }
        profileImage {
          asset {
            url
          }
        }
      }
      releaseDate
      bpm
      key
    }
  }
`;

export const GET_TRENDING_SONGS = gql`
  query GetTrendingSongs($limit: Int) {
    allSong(limit: $limit, where: { isPublic: { eq: true } }) {
      _id
      title
      slug {
        current
      }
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
      persona {
        _id
        name
        slug {
          current
        }
        profileImage {
          asset {
            url
          }
        }
      }
      releaseDate
      bpm
      key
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

export const GET_ALBUMS = gql`
  query GetAlbums($limit: Int, $offset: Int) {
    allAlbum(limit: $limit, offset: $offset, where: { isPublic: { eq: true } }) {
      _id
      title
      slug { current }
      artist {
        _id
        name
        slug { current }
        profileImage {
          asset { url }
        }
      }
      releaseDate
      coverArt {
        asset { url }
        hotspot { x y }
      }
      genre
      label
      spotifyUrl
      youtubeMusicUrl
      totalTracks
      songs {
        _id
        title
        slug { current }
        audioFile {
          asset { url }
        }
        duration
      }
      isPublic
    }
  }
`;

export const GET_ALBUM = gql`
  query GetAlbum($id: ID, $slug: String) {
    album(id: $id, slug: $slug) {
      _id
      title
      slug { current }
      artist {
        _id
        name
        slug { current }
        profileImage {
          asset { url }
        }
        bannerImage {
          asset { url }
        }
        socialLinks {
          twitter
          instagram
          spotify
          youtube
          youtubeMusic
        }
      }
      releaseDate
      coverArt {
        asset { url }
        hotspot { x y }
      }
      genre
      label
      spotifyUrl
      youtubeMusicUrl
      description
      totalTracks
      songs {
        _id
        title
        slug { current }
        audioFile {
          asset { url }
        }
        coverArt {
          asset { url }
          hotspot { x y }
        }
        duration
        genre
        mood
        persona {
          _id
          name
          slug { current }
          profileImage {
            asset { url }
          }
        }
      }
      isPublic
    }
  }
`;

export const GET_ALBUMS_BY_ARTIST = gql`
  query GetAlbumsByArtist($artistSlug: String!) {
    allPersona(where: { slug: { current: { eq: $artistSlug } } }) {
      _id
      name
      slug { current }
    }
  }
  
  query GetAlbumsByArtistId($artistId: ID!) {
    allAlbum(where: { artist: { _id: { eq: $artistId } }, isPublic: { eq: true } }) {
      _id
      title
      slug { current }
      releaseDate
      coverArt {
        asset { url }
        hotspot { x y }
      }
      genre
      totalTracks
      songs {
        _id
        title
        audioFile {
          asset { url }
        }
      }
    }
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