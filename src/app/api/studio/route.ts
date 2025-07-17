import { NextResponse } from 'next/server';
import { apolloClient } from '@/lib/apollo';
import { GET_PERSONAS, GET_FEATURED_SONGS } from '@/lib/queries';

export async function GET() {
  try {
    // Fetch artists (personas) and featured tracks from Sanity
    const { data: personasData } = await apolloClient.query({
      query: GET_PERSONAS,
      variables: { limit: 100 },
      fetchPolicy: 'no-cache',
    });
    const { data: featuredData } = await apolloClient.query({
      query: GET_FEATURED_SONGS,
      fetchPolicy: 'no-cache',
    });

    const artists = personasData?.personas || [];
    const featuredTracks = featuredData?.featuredSongs || [];

    const studioData = {
      name: "Barbu Studio",
      publisher: "DistroKid",
      totalArtists: artists.length,
      totalTracks: featuredTracks.length, // or sum up all tracks if needed
      totalAlbums: 0, // You can fetch albums if you have them in Sanity
      featuredTracks,
      artists,
      lastUpdated: new Date().toISOString(),
    };

    return NextResponse.json(studioData);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch studio data" },
      { status: 500 }
    );
  }
} 