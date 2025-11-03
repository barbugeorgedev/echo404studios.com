"use client";
import { useEffect } from "react";
import ArtistGrid from "@/components/artists/ArtistGrid";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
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
      <main className="p-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-3xl font-header font-bold text-warmGray">Artists Gallery</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} variant="card" className="h-64" />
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
          <h1 className="text-3xl font-header font-bold text-warmGray">Artists Gallery</h1>
        </div>
        <ErrorState message="Failed to load artists." error={new Error(error)} />
      </main>
    );
  }

  // Map artists to ArtistCard props
  const artistData = artists.map((artist, index) => ({
    id: (artist as any)._id || (artist as any).id || `artist-${index}`,
    slug: (artist as any).slug?.current,
    name: artist.name,
    avatar: artist.profileImage?.asset?.url || artist.avatar || `/api/placeholder/150/150?text=${artist.name.charAt(0)}`,
    style: (artist as any).primaryGenre || artist.style || 'Electronic',
    genre: artist.genre || (artist as any).primaryGenre || 'Electronic',
    latestRelease: artist.latestRelease || "Latest Single",
    primaryColor: artist.primaryColor || '#6B46C1',
  }));

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
        <h1 className="text-3xl font-header font-bold text-warmGray">Artists Gallery</h1>
      </div>
      {artistData.length === 0 ? (
        <div className="text-center py-12 text-mutedPurple">
          <p>No artists available at the moment.</p>
        </div>
      ) : (
        <ArtistGrid artists={artistData} />
      )}
    </main>
  );
} 