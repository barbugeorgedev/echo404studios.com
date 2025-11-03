"use client";
import { useQuery } from "@apollo/client";
import { GET_ALBUMS } from "@/lib/queries";
import AlbumCard from "@/components/studio/AlbumCard";
import LoadingState from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";
import { SanityAlbum } from "@/types/sanity";

export default function AlbumsPage() {
  const { data, loading, error } = useQuery(GET_ALBUMS, {
    variables: { limit: 100 },
  });

  if (loading) {
    return (
      <main className="p-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-3xl font-header font-bold text-warmGray">Albums</h1>
        </div>
        <LoadingState message="Loading albums..." />
      </main>
    );
  }

  if (error) {
    return (
      <main className="p-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-3xl font-header font-bold text-warmGray">Albums</h1>
        </div>
        <ErrorState error={error} message="Failed to load albums." />
      </main>
    );
  }

  const albums = data?.allAlbum || [];

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
        <h1 className="text-3xl font-header font-bold text-warmGray">Albums</h1>
      </div>
      
      {albums.length === 0 ? (
        <div className="text-center py-12 text-mutedPurple">
          <p>No albums available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {albums.map((album: SanityAlbum) => {
            const year = album.releaseDate ? new Date(album.releaseDate).getFullYear() : undefined;
            
            return (
              <AlbumCard
                key={album._id}
                id={album._id || ''}
                cover={album.coverArt?.asset?.url || ''}
                title={album.title}
                artist={album.artist?.name || 'Unknown Artist'}
                year={year}
                trackCount={album.totalTracks || album.songs?.length || 0}
                songs={album.songs}
                slug={album.slug?.current}
              />
            );
          })}
        </div>
      )}
    </main>
  );
}

