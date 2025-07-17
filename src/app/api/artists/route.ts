import { NextResponse } from 'next/server';
import { apolloClient } from '@/lib/apollo';
import { GET_PERSONAS } from '@/lib/queries';

export async function GET() {
  try {
    const { data } = await apolloClient.query({
      query: GET_PERSONAS,
      variables: { limit: 100 },
      fetchPolicy: 'no-cache',
    });
    const artists = data?.allPersona || [];
    return NextResponse.json({ artists });
  } catch (error) {
    console.error("Artists API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
} 