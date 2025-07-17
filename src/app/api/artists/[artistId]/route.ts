import { NextResponse } from 'next/server';
import { STUDIO_ARTISTS } from '@/lib/studio-config';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ artistId: string }> }
) {
  try {
    const { artistId } = await params;
    const artist = STUDIO_ARTISTS.find(a => a.id === artistId);
    
    if (!artist) {
      return NextResponse.json(
        { error: 'Artist not found' },
        { status: 404 }
      );
    }

    // Add sample data for the artist
    const artistData = {
      ...artist,
      totalTracks: Math.floor(Math.random() * 20) + 5,
      totalAlbums: Math.floor(Math.random() * 5) + 1,
      latestRelease: "Latest Single",
      avatar: `/api/placeholder/150/150?text=${artist.name.charAt(0)}`,
      // Sample tracks for this artist
      tracks: [
        {
          id: "1",
          title: `${artist.name} Track 1`,
          duration: "3:45",
          isSunoAI: true,
          albumArt: `/api/placeholder/100/100?text=${artist.name.charAt(0)}1`,
        },
        {
          id: "2", 
          title: `${artist.name} Track 2`,
          duration: "2:30",
          isSunoAI: true,
          albumArt: `/api/placeholder/100/100?text=${artist.name.charAt(0)}2`,
        },
        {
          id: "3",
          title: `${artist.name} Track 3`, 
          duration: "4:15",
          isSunoAI: true,
          albumArt: `/api/placeholder/100/100?text=${artist.name.charAt(0)}3`,
        },
      ],
    };

    return NextResponse.json(artistData);
  } catch {
    return NextResponse.json(
      { error: "Artist not found" },
      { status: 404 }
    );
  }
} 