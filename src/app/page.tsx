"use client";
import { useQuery } from "@apollo/client";
import { GET_FEATURED_SONGS, GET_PERSONAS } from "@/lib/queries";
import TrackCard from "@/components/studio/TrackCard";
import ArtistCard from "@/components/artists/ArtistCard";

export default function HomePage() {
  const { data: featuredData, loading: loadingFeatured, error: errorFeatured } = useQuery(GET_FEATURED_SONGS);
  const { data: artistsData, loading: loadingArtists, error: errorArtists } = useQuery(GET_PERSONAS, { variables: { limit: 8 } });

  const featuredTracks = featuredData?.featuredSongs || [];
  const artists = artistsData?.personas || [];

  if (loadingFeatured || loadingArtists) return <div>Loading...</div>;
  if (errorFeatured || errorArtists) return <div>Error loading data.</div>;

  return (
    <main className="p-8 space-y-12 max-w-5xl mx-auto">
      <section>
        <h1 className="text-3xl font-header font-bold mb-6">Featured Tracks</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredTracks.map((track: any) => (
            <TrackCard key={track.id} {...track} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-header font-bold mb-6">Featured Artists</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {artists.map((artist: any) => (
            <ArtistCard key={artist.id} {...artist} />
          ))}
        </div>
      </section>
    </main>
  );
} 