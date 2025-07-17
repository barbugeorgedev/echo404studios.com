import { useState, useMemo } from 'react';
import { useQuery, ApolloError } from '@apollo/client';
import { GET_SONGS, GET_PERSONA_WITH_SONGS } from '@/lib/queries';
import { SanitySong, SanityPersona } from '@/types/sanity';
import { Track, TrackCardProps } from '@/types/track';
import { 
  transformSanitySongToTrack, 
  transformSanitySongToTrackCardProps,
  extractUniqueGenres,
  filterTracksByGenre 
} from '@/lib/transformers';
import { DEFAULT_LIMIT, GENRES } from '@/lib/constants';

interface UseTracksOptions {
  artistSlug?: string;
  limit?: number;
}

interface UseTracksReturn {
  tracks: Track[];
  trackCards: TrackCardProps[];
  genres: string[];
  loading: boolean;
  error: ApolloError | undefined;
  selectedGenre: string;
  setSelectedGenre: (genre: string) => void;
  filteredTracks: Track[];
  filteredTrackCards: TrackCardProps[];
}

export const useTracks = ({ artistSlug, limit = DEFAULT_LIMIT }: UseTracksOptions = {}): UseTracksReturn => {
  const [selectedGenre, setSelectedGenre] = useState<string>(GENRES.ALL);

  // Use different query based on whether we're fetching artist-specific tracks
  const query = artistSlug ? GET_PERSONA_WITH_SONGS : GET_SONGS;
  const variables = artistSlug ? { slug: artistSlug } : { limit };

  const { data, loading, error } = useQuery(query, { variables });

  // Transform data based on query type
  const tracks = useMemo(() => {
    if (!data) return [];

    const songs: SanitySong[] = data.allSong || [];
    const artist: SanityPersona | undefined = data.allPersona?.[0];

    return songs.map(song => transformSanitySongToTrack(song, artist));
  }, [data]);

  const trackCards = useMemo(() => {
    if (!data) return [];

    const songs: SanitySong[] = data.allSong || [];
    const artist: SanityPersona | undefined = data.allPersona?.[0];

    return songs.map(song => transformSanitySongToTrackCardProps(song, artist));
  }, [data]);

  const genres = useMemo(() => extractUniqueGenres(tracks), [tracks]);

  const filteredTracks = useMemo(() => 
    filterTracksByGenre(tracks, selectedGenre), 
    [tracks, selectedGenre]
  );

  const filteredTrackCards = useMemo(() => 
    filterTracksByGenre(trackCards, selectedGenre), 
    [trackCards, selectedGenre]
  );

  return {
    tracks,
    trackCards,
    genres,
    loading,
    error,
    selectedGenre,
    setSelectedGenre,
    filteredTracks,
    filteredTrackCards,
  };
}; 