"use client";
import { useState } from "react";
import ReleaseCard from "@/components/studio/ReleaseCard";
import { useQuery } from "@apollo/client";
import { GET_TRENDING_SONGS } from "@/lib/queries";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

interface Release {
  id: string;
  cover: string;
  title: string;
  artist: string;
  releaseDate: string;
  date: string;
  genre: string;
  trackCount?: number;
  youtubeUrl?: string;
  audioUrl?: string;
  duration?: string;
}

export default function ReleasesPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const { data, loading, error } = useQuery(GET_TRENDING_SONGS, { variables: { limit: 20 } });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const releases: Release[] = (data?.allSong || []).map((song: any) => ({
    id: song._id,
    cover: song.coverArt?.asset?.url || "",
    title: song.title,
    artist: song.persona?.name || "",
    releaseDate: song.releaseDate || "",
    date: song.releaseDate || "",
    genre: song.genre || "",
    youtubeUrl: song.youtubeUrl || "",
    audioUrl: song.audioFile?.asset?.url || "",
    duration: song.duration || "",
  }));

  const periods = [
    { value: "all", label: "All Time" },
    { value: "month", label: "This Month" },
    { value: "week", label: "This Week" },
  ];

  if (loading) {
    return (
      <main className="p-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-3xl font-header font-bold text-warmGray">New Releases</h1>
        </div>
        <div className="mb-8 flex gap-2">
          {periods.map((period) => (
            <Skeleton key={period.value} variant="text" className="h-10 w-24" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} variant="card" className="h-64" />
          ))}
        </div>
      </main>
    );
  }

  if (error) return <ErrorState message="Failed to load releases." error={error as Error} />;

  return (
    <main className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
        <h1 className="text-3xl font-header font-bold text-warmGray">New Releases</h1>
      </div>
      
      <div className="flex gap-2">
        {periods.map((period) => (
          <button
            key={period.value}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedPeriod === period.value 
                ? "bg-electricCyan text-darkBg" 
                : "bg-cardBg text-warmGray hover:bg-surface border border-mutedPurple"
            }`}
            onClick={() => setSelectedPeriod(period.value)}
          >
            {period.label}
          </button>
        ))}
      </div>
      
      {releases.length === 0 ? (
        <div className="text-center py-12 text-mutedPurple">
          <p>No releases available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {releases.map((release: Release) => (
            <ReleaseCard key={release.id} {...release} />
          ))}
        </div>
      )}
    </main>
  );
} 