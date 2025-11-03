import { useQuery, ApolloError } from '@apollo/client';
import { GET_PERSONA_WITH_SONGS } from '@/lib/queries';
import { SanityPersona } from '@/types/sanity';
import { serializeBio } from '@/lib/serializers/bioSerializer';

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
    errorPolicy: 'all', // Continue even if bio field has GraphQL serialization issues
  });

  const rawArtist = data?.allPersona?.[0] || null;
  
  // Bio field is already serialized by the Apollo Link (bioRaw -> bio), but ensure it's properly formatted
  const artist: SanityPersona | null = rawArtist ? {
    ...rawArtist,
    bio: serializeBio((rawArtist as { bioRaw?: unknown; bio?: unknown }).bioRaw || (rawArtist as { bio?: unknown }).bio),
  } : null;

  return {
    artist,
    loading,
    error: error as ApolloError | undefined,
  };
}; 