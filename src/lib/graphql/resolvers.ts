import { sanityClient } from '../sanity';

interface QueryContext {
  limit?: number;
  offset?: number;
  genre?: string;
  mood?: string;
}

interface SongQueryContext extends QueryContext {
  id?: string;
  slug?: string;
}

interface SearchQueryContext {
  query?: string;
}

interface StatsQueryContext {
  songId?: string;
}

interface TrackPlayContext {
  songId: string;
  sessionId: string;
  durationPlayed: number;
}

interface TrackDownloadContext {
  songId: string;
  sessionId: string;
}

interface PersonaContext {
  id?: string;
  limit?: number;
  offset?: number;
}

interface SanitySong {
  _id: string;
  id?: string;
  [key: string]: unknown;
}

interface SanityPersona {
  id?: string;
  _id?: string;
  [key: string]: unknown;
}

interface SanityAnalytics {
  eventType: string;
  timestamp: string;
  durationPlayed?: number;
  completionRate?: number;
  [key: string]: unknown;
}

export const resolvers = {
  Query: {
    songs: async (_: unknown, { limit = 20, offset = 0, genre, mood }: QueryContext) => {
      let query = `*[_type == "song" && isPublic == true`;
      if (genre) query += ` && genre == "${genre}"`;
      if (mood) query += ` && "${mood}" in mood`;
      query += `] | order(releaseDate desc) [${offset}...${offset + limit}] {
        _id,
        title,
        "slug": slug.current,
        duration,
        genre,
        mood,
        "audioUrl": audioFile.asset->url,
        "coverArt": {
          "url": coverArt.asset->url,
          "alt": title,
          "hotspot": coverArt.hotspot
        },
        persona->{
          _id,
          name,
          "slug": slug.current,
          bio,
          voiceCharacteristics,
          "profileImage": {
            "url": profileImage.asset->url,
            "hotspot": profileImage.hotspot
          },
          primaryGenre,
          socialLinks
        },
        lyrics,
        tags,
        releaseDate,
        bpm,
        key
      }`;
      const songs = await sanityClient.fetch(query);
      return songs.map((song: SanitySong) => ({ id: song._id, ...song }));
    },
    song: async (_: unknown, { id, slug }: SongQueryContext) => {
      const query = id
        ? `*[_type == "song" && _id == "${id}"][0]`
        : `*[_type == "song" && slug.current == "${slug}"][0]`;
      const fullQuery = `${query} {
        _id,
        title,
        "slug": slug.current,
        duration,
        genre,
        mood,
        "audioUrl": audioFile.asset->url,
        "coverArt": {
          "url": coverArt.asset->url,
          "alt": title,
          "hotspot": coverArt.hotspot
        },
        persona->{
          _id,
          name,
          "slug": slug.current,
          bio,
          voiceCharacteristics,
          "profileImage": {
            "url": profileImage.asset->url,
            "hotspot": profileImage.hotspot
          },
          "bannerImage": {
            "url": bannerImage.asset->url,
            "hotspot": bannerImage.hotspot
          },
          primaryGenre,
          socialLinks
        },
        lyrics,
        tags,
        releaseDate,
        bpm,
        key
      }`;
      const song = await sanityClient.fetch(fullQuery);
      return song ? { id: song._id, ...song } : null;
    },
    personas: async (_: unknown, { limit = 20, offset = 0 }: PersonaContext) => {
      const query = `*[_type == "persona" && isActive == true] | order(name asc) [${offset}...${offset + limit}] {
        _id,
        name,
        "slug": slug.current,
        bio,
        voiceCharacteristics,
        "profileImage": {
          "url": profileImage.asset->url,
          "hotspot": profileImage.hotspot
        },
        "bannerImage": {
          "url": bannerImage.asset->url,
          "hotspot": bannerImage.hotspot
        },
        primaryGenre,
        socialLinks,
        featuredSong->{
          _id,
          title,
          "slug": slug.current,
          "audioUrl": audioFile.asset->url,
          "coverArt": {
            "url": coverArt.asset->url,
            "alt": title
          }
        }
      }`;
      const personas = await sanityClient.fetch(query);
      return personas.map((persona: SanityPersona) => ({ id: persona._id, ...persona }));
    },
    searchSongs: async (_: unknown, { query }: SearchQueryContext) => {
      const searchQuery = `*[_type == "song" && isPublic == true && (
        title match "${query}*" ||
        persona->name match "${query}*" ||
        genre match "${query}*" ||
        "${query}" in tags
      )] {
        _id,
        title,
        "slug": slug.current,
        duration,
        genre,
        mood,
        "audioUrl": audioFile.asset->url,
        "coverArt": {
          "url": coverArt.asset->url,
          "alt": title
        },
        persona->{
          _id,
          name,
          "slug": slug.current,
          "profileImage": {
            "url": profileImage.asset->url
          }
        },
        tags,
        releaseDate
      }`;
      const songs = await sanityClient.fetch(searchQuery);
      return songs.map((song: SanitySong) => ({ id: song._id, ...song }));
    },
    songStats: async (_: unknown, { songId }: StatsQueryContext) => {
      const analyticsQuery = `*[_type == "analytics" && song._ref == "${songId}"] {
        eventType,
        timestamp,
        durationPlayed,
        completionRate
      }`;
      const analytics = await sanityClient.fetch(analyticsQuery) as SanityAnalytics[];
      const stats = {
        totalPlays: analytics.filter((a: SanityAnalytics) => a.eventType === 'play').length,
        totalDownloads: analytics.filter((a: SanityAnalytics) => a.eventType === 'download').length,
        totalLikes: analytics.filter((a: SanityAnalytics) => a.eventType === 'like').length,
        totalShares: analytics.filter((a: SanityAnalytics) => a.eventType === 'share').length,
        averageCompletionRate: analytics.filter((a: SanityAnalytics) => a.completionRate).reduce((sum: number, a: SanityAnalytics) => sum + (a.completionRate || 0), 0) / analytics.length || 0,
        lastPlayedAt: analytics.filter((a: SanityAnalytics) => a.eventType === 'play').sort((a: SanityAnalytics, b: SanityAnalytics) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0]?.timestamp
      };
      return stats;
    },
    persona: async (_: unknown, { id, slug }: SongQueryContext) => {
      let query;
      if (id) {
        query = `*[_type == "persona" && _id == "${id}"][0]`;
      } else if (slug) {
        query = `*[_type == "persona" && slug.current == "${slug}"][0]`;
      } else {
        return null;
      }
      const persona = await sanityClient.fetch(`${query} {
        _id,
        name,
        slug,
        bio,
        voiceCharacteristics,
        primaryGenre,
        profileImage {
          asset {
            url
          }
          hotspot
        },
        bannerImage {
          asset {
            url
          }
          hotspot
        },
        socialLinks,
        songs[]->{
          _id,
          title,
          slug,
          duration,
          genre,
          mood,
          audioFile {
            asset {
              url
            }
          },
          coverArt {
            asset {
              url
            }
          },
          releaseDate
        },
        featuredSong->{
          _id,
          title,
          slug,
          coverArt {
            asset {
              url
            }
          }
        }
      }`);
      return persona ? { id: persona._id, ...persona } : null;
    }
  },
  Mutation: {
    trackPlay: async (_: unknown, { songId, sessionId, durationPlayed }: TrackPlayContext) => {
      const completionRate = await calculateCompletionRate(songId, durationPlayed);
      await sanityClient.create({
        _type: 'analytics',
        song: {
          _type: 'reference',
          _ref: songId
        },
        eventType: 'play',
        timestamp: new Date().toISOString(),
        sessionId,
        durationPlayed,
        completionRate
      });
      return true;
    },
    trackDownload: async (_: unknown, { songId, sessionId }: TrackDownloadContext) => {
      await sanityClient.create({
        _type: 'analytics',
        song: {
          _type: 'reference',
          _ref: songId
        },
        eventType: 'download',
        timestamp: new Date().toISOString(),
        sessionId
      });
      return true;
    }
  },
  Persona: {
    songs: async (persona: SanityPersona) => {
      const query = `*[_type == "song" && persona._ref == "${persona.id}" && isPublic == true] | order(releaseDate desc) {
        _id,
        title,
        "slug": slug.current,
        duration,
        genre,
        mood,
        "audioUrl": audioFile.asset->url,
        "coverArt": {
          "url": coverArt.asset->url,
          "alt": title
        },
        releaseDate
      }`;
      const songs = await sanityClient.fetch(query);
      return songs.map((song: SanitySong) => ({ id: song._id, ...song }));
    }
  },
  Song: {
    stats: async (song: SanitySong) => {
      const songId = song.id || song._id;
      return resolvers.Query.songStats(null, { songId });
    }
  }
};

async function calculateCompletionRate(songId: string, durationPlayed: number) {
  const song = await sanityClient.fetch(`*[_type == "song" && _id == "${songId}"][0]{ duration }`);
  return song?.duration ? (durationPlayed / song.duration) * 100 : 0;
} 