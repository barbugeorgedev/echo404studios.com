import { NextResponse } from 'next/server';
import { apolloClient } from '@/lib/apollo';
import { GET_PERSONAS, GET_FEATURED_SONGS } from '@/lib/queries';
import { transformSanitySongToTrackCardProps } from '@/lib/transformers';
import { SanitySong, SanityPersona } from '@/types/sanity';
import { serializeBio } from '@/lib/serializers/bioSerializer';

export async function GET() {
  try {
    // Fetch artists (personas) and featured tracks from Sanity
    const { data: personasData } = await apolloClient.query({
      query: GET_PERSONAS,
      variables: { limit: 100 },
      fetchPolicy: 'no-cache',
      errorPolicy: 'all', // Continue even if bioRaw has issues
    });
    const { data: featuredData } = await apolloClient.query({
      query: GET_FEATURED_SONGS,
      fetchPolicy: 'no-cache',
    });

    const rawArtists = personasData?.allPersona || [];
    const artists: SanityPersona[] = rawArtists.map((artist: { bioRaw?: unknown; bio?: unknown; [key: string]: unknown }) => ({
      ...artist,
      bio: serializeBio(artist.bioRaw || artist.bio),
    }));
    const rawFeaturedTracks = featuredData?.allSong || [];
    
    // Transform featured tracks to TrackCardProps format
    const featuredTracks = rawFeaturedTracks.map((song: SanitySong) => {
      return transformSanitySongToTrackCardProps(song, song.persona);
    });

    const studioData = {
      name: "Echo404 Studios",
      publisher: "DistroKid",
      totalArtists: artists.length,
      totalTracks: featuredTracks.length, // or sum up all tracks if needed
      totalAlbums: 0, // You can fetch albums if you have them in Sanity
      featuredTracks,
      artists,
      lastUpdated: new Date().toISOString(),
    };

    return NextResponse.json(studioData);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch studio data" },
      { status: 500 }
    );
  }
} 