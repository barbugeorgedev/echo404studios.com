"use client";
import { useEffect } from "react";
import ArtistGrid from "@/components/artists/ArtistGrid";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
import { useAppStore } from "@/lib/store";

interface ArtistWithSanity {
  _id?: string;
  id?: string;
  name: string;
  slug?: { current?: string };
  style?: string;
  description?: string;
  primaryColor?: string;
  genre?: string;
  primaryGenre?: string;
  totalTracks?: number;
  totalAlbums?: number;
  latestRelease?: string;
  avatar?: string;
  profileImage?: {
    asset?: {
      url?: string;
    };
  };
}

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
  const artistData = artists.map((artist, index) => {
    const artistWithId = artist as unknown as ArtistWithSanity;
    return {
      id: artistWithId._id || artistWithId.id || `artist-${index}`,
      slug: artistWithId.slug?.current,
      name: artistWithId.name,
      avatar: artistWithId.profileImage?.asset?.url || artistWithId.avatar || `/api/placeholder/150/150?text=${artistWithId.name.charAt(0)}`,
      style: artistWithId.primaryGenre || artistWithId.style || 'Electronic',
      genre: artistWithId.genre || artistWithId.primaryGenre || 'Electronic',
      latestRelease: artistWithId.latestRelease || "Latest Single",
      primaryColor: artistWithId.primaryColor || '#6B46C1',
    };
  });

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