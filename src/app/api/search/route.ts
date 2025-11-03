import { NextResponse } from 'next/server';
import { sanityClient } from '@/lib/sanity';

// Define types for search results
interface ArtistResult {
  type: 'artist';
  id: string;
  title: string;
  subtitle: string;
  description: string;
  primaryColor: string;
  genre: string;
  url: string;
}
interface TrackResult {
  type: 'track';
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  genre: string;
  albumArt: string;
}
interface AlbumResult {
  type: 'album';
  id: string;
  title: string;
  subtitle: string;
  description: string;
  year: number;
  trackCount: number;
  genre: string;
  cover: string;
}
type SearchResult = ArtistResult | TrackResult | AlbumResult;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const searchTerm = searchParams.get('q')?.toLowerCase() || '';
    const type = searchParams.get('type') || 'all';
    const results: SearchResult[] = [];

    console.log('Sanity search: term=', searchTerm, 'type=', type);

    // Search tracks from Sanity using GROQ
    if (type === 'all' || type === 'tracks') {
      const songs = await sanityClient.fetch(
        `*[_type == "song" && (title match $q || $q in tags || genre match $q)]{
          _id,
          title,
          "albumArt": coverArt.asset->url,
          duration,
          genre,
          "subtitle": persona->name,
          "logo": persona->profileImage.asset->url
        }`,
        { q: `${searchTerm}*` }
      );
      console.log('Sanity songs result:', songs);
      results.push(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ...songs.map((song: any) => ({
          type: 'track',
          id: song._id,
          title: song.title,
          subtitle: song.subtitle,
          description: `${song.genre || ''} • ${song.duration || ''}`,
          duration: song.duration,
          genre: song.genre,
          albumArt: song.albumArt || '',
          logo: song.logo || '',
        }))
      );
    }

    // Albums: If you have albums in Sanity, add a similar query here
    // Otherwise, you can leave this section as is or remove it

    return NextResponse.json({ results });
  } catch (err) {
    console.error('Search API error:', err);
    return NextResponse.json(
      { error: 'Failed to search' },
      { status: 500 }
    );
  }
} 