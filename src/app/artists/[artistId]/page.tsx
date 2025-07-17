"use client";
import { useParams } from "next/navigation";
import { FaExternalLinkAlt } from "react-icons/fa";
import TracksPageLayout from "@/components/layout/TracksPageLayout";
import ArtistHeader from "@/components/artists/ArtistHeader";
import LoadingState from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";
import SEOHead from "@/components/ui/SEOHead";
import { useAppStore } from "@/lib/store";
import { useArtist } from "@/hooks/useArtist";
import { useTracks } from "@/hooks/useTracks";
import { APP_NAME, APP_URL, ERROR_MESSAGES, LOADING_MESSAGES, GENRES } from "@/lib/constants";

export default function ArtistPage() {
  const params = useParams();
  const artistSlug = params.artistId as string;
  const { setCurrentTrack, setIsPlaying } = useAppStore();

  const { artist, loading: artistLoading, error: artistError } = useArtist({ artistSlug });
  const {
    filteredTrackCards,
    loading: tracksLoading,
    error: tracksError,
  } = useTracks({ artistSlug });

  const loading = artistLoading || tracksLoading;
  const error = artistError || tracksError;

  if (loading) return <LoadingState message={LOADING_MESSAGES.ARTIST} />;
  if (error || !artist || !artist.name) return <ErrorState error={error} message={ERROR_MESSAGES.LOADING_ARTIST} />;

  // SEO meta tags
  const pageTitle = `${artist.name} | ${APP_NAME}`;
  const pageDescription = artist.bio || `Listen to music by ${artist.name} on ${APP_NAME}.`;
  const canonicalUrl = `${APP_URL}/artists/${artist.slug?.current || artist._id}`;
  const ogImage = artist.profileImage?.asset?.url || '/api/placeholder/300/300?text=' + encodeURIComponent(artist.name.charAt(0));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    'name': artist.name,
    'description': artist.bio || undefined,
    'image': ogImage,
    'url': canonicalUrl,
    'genre': artist.primaryGenre || undefined,
    'sameAs': [
      artist.socialLinks?.twitter,
      artist.socialLinks?.instagram,
      artist.socialLinks?.spotify,
      artist.socialLinks?.youtube
    ].filter(Boolean),
  };

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        ogImage={ogImage}
        ogType="profile"
        jsonLd={jsonLd}
      />
      <main className="p-8 max-w-3xl mx-auto space-y-8">
        <ArtistHeader artist={artist} />
        
        <TracksPageLayout
          title="Latest Tracks"
          tracks={filteredTrackCards}
          genres={[]}
          selectedGenre={GENRES.ALL}
          onGenreChange={() => {}}
          loading={tracksLoading}
          error={tracksError}
          emptyMessage={ERROR_MESSAGES.NO_TRACKS_ARTIST}
          showGenreFilter={false}
        />

        {/* YouTube Music Link */}
        <section className="bg-cardBg rounded-card p-6 border border-mutedPurple text-center">
          <h2 className="text-xl font-header font-bold text-warmGray mb-4">
            Listen on YouTube Music
          </h2>
          <p className="text-mutedPurple mb-4">
            All tracks by {artist.name} are available on YouTube Music
          </p>
          <a
            href={`https://music.youtube.com/search?q=${encodeURIComponent(artist.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-neonPink text-white font-bold rounded-button hover:bg-electricCyan hover:text-darkBg transition-colors"
          >
            <FaExternalLinkAlt size={18} />
            Open on YouTube Music
          </a>
        </section>
      </main>
    </>
  );
} 