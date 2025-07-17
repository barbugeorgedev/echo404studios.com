"use client";
import { useEffect } from "react";
import ArtistGrid from "@/components/artists/ArtistGrid";
import { useAppStore } from "@/lib/store";

export default function ArtistsGallery() {
  const { 
    artists, 
    loading, 
    error, 
    fetchArtists 
  } = useAppStore();

  useEffect(() => {
    fetchArtists();
  }, [fetchArtists]);

  if (loading) {
    return (
      <main className="p-8">
        <h1 className="text-3xl font-header mb-8">Artists Gallery</h1>
        <div className="animate-pulse grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 bg-cardBg rounded-card"></div>
          ))}
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="p-8">
        <h1 className="text-3xl font-header mb-8">Artists Gallery</h1>
        <div className="text-neonPink text-center py-8">
          Error: {error}
        </div>
      </main>
    );
  }

  // Map artists to ArtistCard props
  const artistData = artists.map(artist => ({
    id: artist.id,
    slug: artist.slug?.current,
    name: artist.name,
    avatar: artist.profileImage?.asset?.url || artist.avatar || `/api/placeholder/150/150?text=${artist.name.charAt(0)}`,
    style: artist.style,
    genre: artist.genre,
    latestRelease: artist.latestRelease || "Latest Single",
    primaryColor: artist.primaryColor,
  }));

  return (
    <main className="p-8">
      <h1 className="text-3xl font-header mb-8">Artists Gallery</h1>
      <ArtistGrid artists={artistData} />
    </main>
  );
} 