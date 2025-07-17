import { useQuery, ApolloError } from '@apollo/client';
import { GET_PERSONA_WITH_SONGS } from '@/lib/queries';
import { SanityPersona } from '@/types/sanity';

interface UseArtistOptions {
  artistSlug: string;
}

interface UseArtistReturn {
  artist: SanityPersona | null;
  loading: boolean;
  error: ApolloError | undefined;
}

export const useArtist = ({ artistSlug }: UseArtistOptions): UseArtistReturn => {
  const { data, loading, error } = useQuery(GET_PERSONA_WITH_SONGS, {
    variables: { slug: artistSlug },
  });

  const artist = data?.allPersona?.[0] || null;

  return {
    artist,
    loading,
    error,
  };
}; 