"use client";
import { FaPlay, FaUsers, FaChartLine, FaRegStar } from "react-icons/fa";
import { useEffect, useState } from "react";
import TrackCard from "@/components/studio/TrackCard";

interface StudioData {
  totalArtists: number;
  totalTracks: number;
  featuredTracks: any[];
}

export default function StudioPage() {
  const [studioData, setStudioData] = useState<StudioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStudio() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/studio");
        if (!res.ok) throw new Error("Failed to fetch studio data");
        const data = await res.json();
        setStudioData(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    fetchStudio();
  }, []);

  const stats = [
    {
      label: "Total Artists",
      value: studioData?.totalArtists?.toString() || "-",
      icon: FaUsers,
      color: "text-electricCyan",
    },
    {
      label: "Total Tracks",
      value: studioData?.totalTracks?.toString() || "-",
      icon: FaPlay,
      color: "text-neonPink",
    },
    {
      label: "AI Generated",
      value: studioData?.featuredTracks?.length?.toString() || "-",
      icon: FaRegStar,
      color: "text-celestialBlue",
    },
    {
      label: "Monthly Plays",
      value: "-", // Not available from Sanity
      icon: FaChartLine,
      color: "text-deepPurple",
    },
  ];

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-header">Studio Dashboard</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-cardBg rounded-card p-6 border border-mutedPurple"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-warmGray text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
                <Icon className={`${stat.color} text-3xl`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Featured Tracks */}
      <div>
        <h2 className="text-2xl font-header font-bold text-warmGray mb-6 flex items-center gap-2">
          <FaPlay className="text-electricCyan" size={24} />
          Featured Tracks
        </h2>
        <div className="space-y-2">
          {studioData?.featuredTracks?.map((track: any) => (
            <TrackCard key={track.id} {...track} />
          ))}
        </div>
      </div>
    </div>
  );
} 