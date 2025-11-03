"use client";
import { FaPlay, FaUsers, FaChartLine, FaRegStar } from "react-icons/fa";
import { useEffect, useState } from "react";
import TrackCard from "@/components/studio/TrackCard";
import ErrorState from "@/components/ui/ErrorState";

interface StudioData {
  totalArtists: number;
  totalTracks: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

  if (loading) {
    return (
      <main className="p-8 space-y-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-3xl font-header font-bold text-warmGray">Studio Dashboard</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-cardBg rounded-card p-6 border border-mutedPurple">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-4 w-24 bg-mutedPurple/20 rounded animate-pulse" />
                  <div className="h-8 w-16 bg-mutedPurple/20 rounded animate-pulse" />
                </div>
                <div className="w-12 h-12 bg-mutedPurple/20 rounded-full animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </main>
    );
  }
  
  if (error) return <ErrorState message="Failed to load studio data." error={new Error(error)} />;

  return (
    <main className="p-8 space-y-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4">
        <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
        <h1 className="text-3xl font-header font-bold text-warmGray">Studio Dashboard</h1>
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
      <section>
        <div className="flex items-center gap-4 mb-6">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h2 className="text-2xl font-header font-bold text-warmGray flex items-center gap-2">
            <FaPlay className="text-electricCyan" size={24} />
            Featured Tracks
          </h2>
        </div>
        {(!studioData?.featuredTracks || studioData.featuredTracks.length === 0) ? (
          <div className="text-center py-12 text-mutedPurple">
            <p>No featured tracks available at the moment.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {studioData.featuredTracks.map((track: any) => (
              <TrackCard key={track.id} {...track} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
} 