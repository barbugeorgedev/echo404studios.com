import { NextResponse } from 'next/server';
import { apolloClient } from '@/lib/apollo';
import { GET_PERSONA_WITH_SONGS } from '@/lib/queries';
import { SanityPersona } from '@/types/sanity';
import { serializeBio } from '@/lib/serializers/bioSerializer';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ artistId: string }> }
) {
  try {
    const { artistId } = await params;
    
    const { data } = await apolloClient.query({
      query: GET_PERSONA_WITH_SONGS,
      variables: { slug: artistId },
      fetchPolicy: 'no-cache',
      errorPolicy: 'all', // Continue even if bioRaw has issues
    });
    
    const rawPersona = data?.allPersona?.[0];
    
    if (!rawPersona) {
      return NextResponse.json(
        { error: 'Artist not found' },
        { status: 404 }
      );
    }

    const persona: SanityPersona = {
      ...rawPersona,
      // Handle bioRaw (from GraphQL) and map to bio, or use existing bio
      bio: serializeBio((rawPersona as { bioRaw?: unknown; bio?: unknown }).bioRaw || (rawPersona as { bio?: unknown }).bio),
    };

    return NextResponse.json(persona);
  } catch {
    return NextResponse.json(
      { error: "Artist not found" },
      { status: 404 }
    );
  }
} 