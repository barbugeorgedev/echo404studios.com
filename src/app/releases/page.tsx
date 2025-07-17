"use client";
import { useState } from "react";
import ReleaseCard from "@/components/studio/ReleaseCard";
import { useQuery } from "@apollo/client";
import { GET_TRENDING_SONGS } from "@/lib/queries";

interface Release {
  id: string;
  cover: string;
  title: string;
  artist: string;
  releaseDate: string;
  date: string;
  genre: string;
  trackCount?: number;
  isSunoAI: boolean;
  youtubeUrl?: string;
}

export default function ReleasesPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const { data, loading, error } = useQuery(GET_TRENDING_SONGS, { variables: { limit: 20 } });

  const releases: Release[] = (data?.trendingSongs || []).map((song: any) => ({
    id: song.id,
    cover: song.coverArt?.url || "",
    title: song.title,
    artist: song.persona?.name || "",
    releaseDate: song.releaseDate || "",
    date: song.releaseDate || "",
    genre: song.genre || "",
    isSunoAI: true,
    youtubeUrl: song.youtubeUrl || "",
  }));

  const periods = [
    { value: "all", label: "All Time" },
    { value: "month", label: "This Month" },
    { value: "week", label: "This Week" },
  ];

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading releases.</div>;

  return (
    <div>
      <div className="mb-4 flex gap-2">
        {periods.map((period) => (
          <button
            key={period.value}
            className={`px-4 py-2 rounded ${selectedPeriod === period.value ? "bg-electricCyan text-darkBg" : "bg-cardBg text-warmGray"}`}
            onClick={() => setSelectedPeriod(period.value)}
          >
            {period.label}
          </button>
        ))}
      </div>
      <div>
        {releases.map((release: Release) => (
          <ReleaseCard key={release.id} {...release} />
        ))}
      </div>
    </div>
  );
} 