"use client";
import TrackCard from "@/components/studio/TrackCard";
import StyleFilter from "@/components/ui/StyleFilter";
import { useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_SONGS } from "@/lib/queries";
import { formatDuration } from "@/lib/utils";

interface Track {
  id: string;
  albumArt: string;
  title: string;
  artist: string;
  duration: string;
  isSunoAI: boolean;
  genre: string;
  songImage?: string;
  coverArt?: {
    asset?: {
      url?: string;
    };
    hotspot?: {
      x?: number;
      y?: number;
    };
  };
}

export default function CatalogPage() {
  const [selectedStyle, setSelectedStyle] = useState<string>("All");
  const { data, loading, error } = useQuery(GET_SONGS, { variables: { limit: 100 } });

  console.log('GraphQL data:', data);
  console.log('GraphQL loading:', loading);
  console.log('GraphQL error:', error);

  const tracks: Track[] = (data?.allSong || []).map((song: { _id?: string; id?: string; title: string; duration?: number | string; coverArt?: { asset?: { url?: string }; hotspot?: { x?: number; y?: number } }; persona?: { name?: string }; genre?: string; audioFile?: { asset?: { url?: string } } }) => {
    console.log('Processing song:', song);
    console.log('Song duration:', song.duration, 'Type:', typeof song.duration);
    
    const songId = (song.id || song._id || song.title).toString();
    
    // Format duration properly
    let durationStr = '';
    if (typeof song.duration === 'number') {
      durationStr = formatDuration(song.duration);
      console.log('Number duration converted to:', durationStr);
    } else if (typeof song.duration === 'string') {
      // If it's already a formatted string like "3:45", use it as is
      if (song.duration.includes(':')) {
        durationStr = song.duration;
        console.log('String duration with colon:', durationStr);
      } else {
        // If it's a number as string, convert to number and format
        const durationNum = parseFloat(song.duration);
        if (!isNaN(durationNum)) {
          durationStr = formatDuration(durationNum);
          console.log('String duration converted to number:', durationStr);
        } else {
          durationStr = '0:00';
          console.log('Invalid string duration, using default');
        }
      }
    } else {
      // For null/undefined durations, pass '0:00' and let TrackCard calculate from audio
      durationStr = '0:00';
      console.log('No duration data, using default - TrackCard will calculate from audio');
    }

    return {
      id: songId,
      albumArt: song.coverArt?.asset?.url || "",
      title: song.title,
      artist: song.persona?.name || "",
      duration: durationStr,
      isSunoAI: true,
      genre: song.genre || "",
      audioUrl: song.audioFile?.asset?.url || "",
      songImage: song.coverArt?.asset?.url || "", // Use coverArt as song image
      coverArt: song.coverArt, // Pass full coverArt structure for optimization
    };
  });

  console.log('Final tracks array:', tracks);

  const styles: string[] = [
    "All",
    ...Array.from(new Set(tracks.map((track: Track) => track.genre).filter((g): g is string => Boolean(g)))),
  ];

  // Filter tracks by selected style
  const filteredTracks: Track[] = selectedStyle === "All"
    ? tracks
    : tracks.filter((track: Track) => track.genre === selectedStyle);

  console.log('Selected style:', selectedStyle);
  console.log('All tracks before filtering:', tracks);
  console.log('Filtered tracks:', filteredTracks);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading tracks.</div>;

  return (
    <div>
      <StyleFilter
        styles={styles}
        selected={selectedStyle}
        onSelect={setSelectedStyle}
      />
      <div>
        {filteredTracks.map((track: Track) => {
          console.log('Rendering TrackCard with track:', track);
          console.log('Track duration being passed:', track.duration);
          return (
            <TrackCard key={track.title + track.artist} {...track} />
          );
        })}
      </div>
    </div>
  );
} 