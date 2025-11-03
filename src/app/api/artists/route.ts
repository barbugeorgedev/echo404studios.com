import { NextResponse } from 'next/server';
import { apolloClient } from '@/lib/apollo';
import { GET_PERSONAS_FOR_HOMEPAGE } from '@/lib/queries';
import { SanityPersona } from '@/types/sanity';

export async function GET() {
  try {
    const { data } = await apolloClient.query({
      query: GET_PERSONAS_FOR_HOMEPAGE,
      variables: { limit: 100 },
      fetchPolicy: 'no-cache',
    });
    const rawArtists = data?.allPersona || [];
    const artists: SanityPersona[] = rawArtists;
    return NextResponse.json({ artists });
  } catch (error) {
    console.error("Artists API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
} 