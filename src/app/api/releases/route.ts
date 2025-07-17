import { NextResponse } from 'next/server';
import { apolloClient } from '@/lib/apollo';
import { GET_TRENDING_SONGS } from '@/lib/queries';

export async function GET() {
  try {
    const { data } = await apolloClient.query({
      query: GET_TRENDING_SONGS,
      variables: { limit: 20 },
      fetchPolicy: 'no-cache',
    });
    const releases = data?.trendingSongs || [];
    return NextResponse.json({ releases });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch releases" },
      { status: 500 }
    );
  }
} 