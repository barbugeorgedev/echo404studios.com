"use client";
import { useQuery } from "@apollo/client";
import { GET_FEATURED_SONGS, GET_PERSONAS_FOR_HOMEPAGE } from "@/lib/queries";
import TrackCard from "@/components/studio/TrackCard";
import ArtistGrid from "@/components/artists/ArtistGrid";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
import { SanitySong, SanityPersona } from "@/types/sanity";
import { transformSanitySongToTrackCardProps } from "@/lib/transformers";
import { ERROR_MESSAGES } from "@/lib/constants";

export default function HomePage() {
  const { data: featuredData, loading: loadingFeatured, error: errorFeatured } = useQuery(GET_FEATURED_SONGS);
  const { data: artistsData, loading: loadingArtists, error: errorArtists } = useQuery(GET_PERSONAS_FOR_HOMEPAGE, { 
    variables: { limit: 8 },
  });

  const featuredTracks = featuredData?.allSong || [];
  const artists = artistsData?.allPersona || [];
  const loading = loadingFeatured || loadingArtists;
  const error = errorFeatured || errorArtists;

  if (loading) {
    return (
      <main className="p-8 space-y-12 max-w-6xl mx-auto">
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
            <h1 className="text-3xl font-header font-bold text-warmGray">Featured Tracks</h1>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} variant="card" className="h-32" />
            ))}
          </div>
        </section>
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
            <h2 className="text-2xl font-header font-bold text-warmGray">Featured Artists</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} variant="card" className="h-64" />
            ))}
          </div>
        </section>
      </main>
    );
  }

  if (error) return <ErrorState message={ERROR_MESSAGES.LOADING_HOME} error={error as Error} />;

  // Map artists to ArtistCard props format
  const artistData = artists.map((artist: SanityPersona, index: number) => ({
    id: artist._id || artist.slug?.current || `artist-${index}`,
    slug: artist.slug?.current,
    name: artist.name || 'Unknown Artist',
    avatar: artist.profileImage?.asset?.url || '/api/placeholder/300/300?text=' + encodeURIComponent((artist.name || 'A').charAt(0)),
    style: artist.primaryGenre || 'Electronic',
    genre: artist.primaryGenre || 'Electronic',
    latestRelease: 'Latest Release',
    primaryColor: '#6B46C1',
  }));

  return (
    <main className="p-8 space-y-12 max-w-6xl mx-auto">
      <section>
        <div className="flex items-center gap-4 mb-6">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-3xl font-header font-bold text-warmGray">Featured Tracks</h1>
        </div>
        {featuredTracks.length === 0 ? (
          <div className="text-center py-12 text-mutedPurple">
            <p>No featured tracks available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredTracks.map((track: SanitySong) => {
              const trackProps = transformSanitySongToTrackCardProps(track, track.persona);
              return <TrackCard key={trackProps.id} {...trackProps} />;
            })}
          </div>
        )}
      </section>
      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h2 className="text-2xl font-header font-bold text-warmGray">Featured Artists</h2>
        </div>
        {artistData.length === 0 ? (
          <div className="text-center py-12 text-mutedPurple">
            <p>No artists available at the moment.</p>
          </div>
        ) : (
          <ArtistGrid artists={artistData} />
        )}
      </section>
    </main>
  );
} 