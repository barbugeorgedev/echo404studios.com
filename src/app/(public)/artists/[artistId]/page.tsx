"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@apollo/client";
import { FaExternalLinkAlt, FaTwitter, FaInstagram, FaSpotify, FaYoutube, FaMusic } from "react-icons/fa";
import TracksPageLayout from "@/components/layout/TracksPageLayout";
import ArtistHeader from "@/components/artists/ArtistHeader";
import AlbumCard from "@/components/studio/AlbumCard";
import LoadingState from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";
import SEOHead from "@/components/ui/SEOHead";
import PortableTextRenderer from "@/components/ui/PortableTextRenderer";
import { useArtist } from "@/hooks/useArtist";
import { useTracks } from "@/hooks/useTracks";
import { GET_ALBUMS } from "@/lib/queries";
import { SanityAlbum } from "@/types/sanity";
import { APP_NAME, APP_URL, ERROR_MESSAGES, LOADING_MESSAGES, GENRES } from "@/lib/constants";
import { useAppStore } from "@/lib/store";
import { transformTrackToPlayable } from "@/lib/transformers";

export default function ArtistPage() {
  const params = useParams();
  const artistSlug = params.artistId as string;

  const { setPlaylist, setCurrentTrack, setIsPlaying } = useAppStore();
  const { artist, loading: artistLoading, error: artistError } = useArtist({ artistSlug });
  const {
    filteredTrackCards,
    loading: tracksLoading,
    error: tracksError,
  } = useTracks({ artistSlug });

  // Fetch albums for this artist
  const { data: albumsData } = useQuery(GET_ALBUMS, {
    variables: { limit: 100 },
  });

  const loading = artistLoading || tracksLoading;
  const error = artistError || tracksError;

  if (loading) return <LoadingState message={LOADING_MESSAGES.ARTIST} />;
  if (error || !artist || !artist.name) return <ErrorState error={error} message={ERROR_MESSAGES.LOADING_ARTIST} />;

  const allAlbums = albumsData?.allAlbum || [];
  const artistAlbums = allAlbums.filter((album: SanityAlbum) => 
    album.artist?._id === artist._id || album.artist?.slug?.current === artistSlug
  );

  // Handle Play All from artist header
  const handlePlayAllArtist = () => {
    const playableTracks = filteredTrackCards
      .filter(track => track.audioUrl)
      .map(track => transformTrackToPlayable(track));

    if (playableTracks.length > 0) {
      setPlaylist(playableTracks, artist.name);
      setCurrentTrack(playableTracks[0]);
      setIsPlaying(true);
    }
  };

  // Helper function to check if content is PortableText
  const isPortableText = (content: unknown): content is Array<{ _type: string }> => {
    return Array.isArray(content) && content.length > 0 && content[0]?._type === 'block';
  };

  // Get bio for SEO (plain text extraction)
  const getBioText = () => {
    if (!artist.bio) return '';
    if (typeof artist.bio === 'string') return artist.bio;
    // Extract text from PortableText for SEO
    if (isPortableText(artist.bio)) {
      return artist.bio
        .map(block => {
          if (block._type === 'block' && 'children' in block) {
            return (block.children as Array<{ text?: string }>)
              .map(child => child.text || '')
              .join('');
          }
          return '';
        })
        .join(' ');
    }
    return '';
  };

  // SEO meta tags
  const pageTitle = `${artist.name} | ${APP_NAME}`;
  const pageDescription = getBioText() || `Listen to music by ${artist.name} on ${APP_NAME}.`;
  const canonicalUrl = `${APP_URL}/artists/${artist.slug?.current || artist._id}`;
  const ogImage = artist.profileImage?.asset?.url || '/api/placeholder/300/300?text=' + encodeURIComponent(artist.name.charAt(0));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    'name': artist.name,
    'description': getBioText() || undefined,
    'image': ogImage,
    'url': canonicalUrl,
    'genre': artist.primaryGenre || undefined,
    'sameAs': [
      artist.socialLinks?.twitter,
      artist.socialLinks?.instagram,
      artist.socialLinks?.spotify,
      artist.socialLinks?.youtube,
      artist.socialLinks?.youtubeMusic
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
      <main className="min-h-screen bg-darkBg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-10 md:space-y-12">
          <ArtistHeader 
            artist={artist} 
            tracks={filteredTrackCards}
            onPlayAll={handlePlayAllArtist}
          />
          
          {/* About Section */}
          {artist.bio && (
            <section className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
                <h2 className="text-2xl md:text-3xl font-header font-bold text-white">
                  About {artist.name}
                </h2>
              </div>
              <div className="bg-cardBg rounded-card p-6 md:p-8 border border-mutedPurple/30 backdrop-blur-sm shadow-xl">
                {typeof artist.bio === 'string' ? (
                  <p className="text-warmGray text-base md:text-lg leading-relaxed whitespace-pre-wrap">
                    {artist.bio}
                  </p>
                ) : (
                  <PortableTextRenderer content={artist.bio} />
                )}
                {artist.voiceCharacteristics && artist.voiceCharacteristics.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-mutedPurple/30">
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 bg-electricCyan rounded-full"></span>
                      Voice Characteristics
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {artist.voiceCharacteristics.map((characteristic, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-mutedPurple/30 text-electricCyan border border-electricCyan/30 hover:bg-electricCyan/10 transition-colors capitalize"
                        >
                          {characteristic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
          
          {/* Albums Section */}
          {artistAlbums.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
                <h2 className="text-2xl md:text-3xl font-header font-bold text-white">
                  Albums
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {artistAlbums.map((album: SanityAlbum) => {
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
            </section>
          )}
          
          {/* Tracks Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
              <h2 className="text-2xl md:text-3xl font-header font-bold text-white">
                Latest Tracks
              </h2>
            </div>
            <TracksPageLayout
              title=""
              tracks={filteredTrackCards}
              genres={[]}
              selectedGenre={GENRES.ALL}
              onGenreChange={() => {}}
              loading={tracksLoading}
              error={tracksError}
              emptyMessage={ERROR_MESSAGES.NO_TRACKS_ARTIST}
              showGenreFilter={false}
              contextTracks={filteredTrackCards}
              contextTitle={artist.name}
            />
          </section>

          {/* Social Links Section */}
          {(() => {
            if (!artist.socialLinks) return null;

            const socialLinks = [
              { key: 'twitter', label: 'Twitter', icon: FaTwitter, url: artist.socialLinks.twitter, color: 'hover:text-[#1DA1F2]' },
              { key: 'instagram', label: 'Instagram', icon: FaInstagram, url: artist.socialLinks.instagram, color: 'hover:text-[#E4405F]' },
              { key: 'spotify', label: 'Spotify', icon: FaSpotify, url: artist.socialLinks.spotify, color: 'hover:text-[#1DB954]' },
              { key: 'youtube', label: 'YouTube', icon: FaYoutube, url: artist.socialLinks.youtube, color: 'hover:text-[#FF0000]' },
              { key: 'youtubeMusic', label: 'YouTube Music', icon: FaMusic, url: artist.socialLinks.youtubeMusic, color: 'hover:text-[#FF0000]' },
            ].filter(link => link.url);

            if (socialLinks.length === 0) return null;

            return (
              <section className="bg-cardBg rounded-card p-6 md:p-8 border border-mutedPurple/30 backdrop-blur-sm shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-1 w-8 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
                  <h2 className="text-xl md:text-2xl font-header font-bold text-white">
                    Connect
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {socialLinks.map(({ key, label, icon: Icon, url, color }) => {
                    const handleClick = () => {
                      window.open(url, '_blank', 'noopener,noreferrer');
                    };

                    const handleKeyDown = (e: React.KeyboardEvent) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleClick();
                      }
                    };

                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex items-center gap-3 px-5 py-4 bg-surface/50 hover:bg-surface border border-mutedPurple/30 hover:border-electricCyan/50 rounded-card transition-all duration-300 hover:shadow-lg hover:shadow-electricCyan/10 hover:-translate-y-1"
                        aria-label={`Visit ${artist.name} on ${label}`}
                        tabIndex={0}
                        onKeyDown={handleKeyDown}
                      >
                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-mutedPurple/20 group-hover:bg-mutedPurple/30 flex items-center justify-center transition-colors ${color}`}>
                          <Icon size={20} className="text-warmGray group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-semibold text-sm md:text-base truncate">
                              {label}
                            </span>
                            <FaExternalLinkAlt size={12} className="text-warmGray group-hover:text-electricCyan transition-colors flex-shrink-0" />
                          </div>
                        </div>
                        <div className="absolute inset-0 rounded-card bg-gradient-to-r from-electricCyan/0 via-electricCyan/0 to-electricCyan/0 group-hover:from-electricCyan/5 group-hover:via-electricCyan/5 group-hover:to-electricCyan/5 transition-all duration-300 pointer-events-none" />
                      </a>
                    );
                  })}
                </div>
              </section>
            );
          })()}
        </div>
      </main>
    </>
  );
} 