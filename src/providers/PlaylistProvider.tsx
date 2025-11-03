"use client";
import { useEffect } from "react";
import { useQuery } from "@apollo/client";
import { GET_SONGS } from "@/lib/queries";
import { useAppStore } from "@/lib/store";
import { transformSanitySongToTrack, transformTrackToPlayable } from "@/lib/transformers";
import { SanitySong } from "@/types/sanity";

export default function PlaylistProvider({ children }: { children: React.ReactNode }) {
  const { setPlaylist, playlist } = useAppStore();
  const { data } = useQuery(GET_SONGS, { variables: { limit: 200 } });

  // Load all songs into the playlist on mount
  useEffect(() => {
    if (data?.allSong && playlist.length === 0) {
      const tracks = (data.allSong as SanitySong[]).map((song) => {
        const track = transformSanitySongToTrack(song, song.persona);
        return transformTrackToPlayable(track);
      });
      setPlaylist(tracks);
    }
  }, [data, setPlaylist, playlist.length]);

  return <>{children}</>;
}

