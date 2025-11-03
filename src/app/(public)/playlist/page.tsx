"use client";
import { useEffect } from "react";
import { useQuery } from "@apollo/client";
import { GET_SONGS } from "@/lib/queries";
import TrackCard from "@/components/studio/TrackCard";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
import { SanitySong } from "@/types/sanity";
import { transformSanitySongToTrackCardProps, transformTrackToPlayable } from "@/lib/transformers";
import { useAppStore } from "@/lib/store";

export default function PlaylistPage() {
  const { data, loading, error } = useQuery(GET_SONGS, { variables: { limit: 100 } });
  const { setPlaylist } = useAppStore();

  // Transform songs to tracks and set them as the playlist
  useEffect(() => {
    if (data?.allSong) {
      const tracks = (data.allSong as SanitySong[]).map((song) => {
        const trackCardProps = transformSanitySongToTrackCardProps(song, song.persona);
        return transformTrackToPlayable(trackCardProps);
      });
      setPlaylist(tracks);
    }
  }, [data, setPlaylist]);

  if (loading) {
    return (
      <main className="p-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-3xl font-header font-bold text-warmGray">All Songs Playlist</h1>
        </div>
        <div className="space-y-3">
          {[...Array(10)].map((_, i) => (
            <Skeleton key={i} variant="card" className="h-20" />
          ))}
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="p-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-3xl font-header font-bold text-warmGray">All Songs Playlist</h1>
        </div>
        <ErrorState message="Failed to load playlist." error={error as Error} />
      </main>
    );
  }

  const songs = (data?.allSong || []) as SanitySong[];

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
        <h1 className="text-3xl font-header font-bold text-warmGray">All Songs Playlist</h1>
      </div>
      
      {songs.length === 0 ? (
        <div className="text-center py-12 text-mutedPurple">
          <p>No songs available at the moment.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {songs.map((song: SanitySong) => {
            const trackProps = transformSanitySongToTrackCardProps(song, song.persona);
            return <TrackCard key={trackProps.id} {...trackProps} />;
          })}
        </div>
      )}
    </main>
  );
}

