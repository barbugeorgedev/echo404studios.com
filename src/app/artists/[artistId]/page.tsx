"use client";
import { useParams } from "next/navigation";
import { FaPlay, FaExternalLinkAlt } from "react-icons/fa";
import TrackCard, { TrackCardProps } from "@/components/studio/TrackCard";
import { useAppStore } from "@/lib/store";
import { useQuery } from "@apollo/client";
import { GET_PERSONA_WITH_SONGS } from "@/lib/queries";
import Image from 'next/image';
import Head from 'next/head';
import { formatDuration } from "@/lib/utils";

export default function ArtistPage() {
  const params = useParams();
  const artistSlug = params.artistId as string;
  const { setCurrentTrack, setIsPlaying } = useAppStore();

  const { data, loading, error } = useQuery(GET_PERSONA_WITH_SONGS, {
    variables: { slug: artistSlug },
  });

  const artist = data?.allPersona?.[0] || null;
  
  console.log('Artist page - GraphQL data:', data);
  console.log('Artist page - Artist:', artist);
  console.log('Artist page - Songs:', data?.allSong);
  
  const artistTracks: TrackCardProps[] = (data?.allSong || []).map((song: { id?: string; _id?: string; title: string; duration?: string | number; coverArt?: { asset?: { url?: string }; hotspot?: { x?: number; y?: number } }; audioFile?: { asset?: { url?: string } } }) => {
    console.log('Track audioUrl:', song.audioFile?.asset?.url);
    console.log('Track duration raw:', song.duration, 'Type:', typeof song.duration);
    
    const songId = (song.id || song._id || '').toString();
    
    // Simple duration formatting - let TrackCard handle audio calculation
    let durationStr = '0:00';
    if (song.duration === null || song.duration === undefined) {
      // Pass '0:00' and let TrackCard calculate from audio file
      durationStr = '0:00';
      console.log('No duration data, using default - TrackCard will calculate from audio');
    } else if (typeof song.duration === 'number') {
      durationStr = formatDuration(song.duration);
      console.log('Number duration converted to:', durationStr);
    } else if (typeof song.duration === 'string') {
      if (song.duration && song.duration.includes(':')) {
        durationStr = song.duration;
        console.log('String duration with colon:', durationStr);
      } else {
        const durationNum = parseFloat(song.duration);
        if (!isNaN(durationNum)) {
          durationStr = formatDuration(durationNum);
          console.log('String duration converted to number:', durationStr);
        } else {
          durationStr = '0:00';
          console.log('Invalid string duration, using default');
        }
      }
    } else {
      durationStr = '0:00';
      console.log('No duration or invalid type, using default');
    }
    
    console.log('Final duration for track:', durationStr);
    
    return {
      id: songId,
      title: song.title,
      artist: artist?.name || '',
      duration: durationStr,
      albumArt: song.coverArt?.asset?.url || '',
      isSunoAI: true,
      logo: artist?.profileImage?.asset?.url || '',
      audioUrl: song.audioFile?.asset?.url || '',
      songImage: song.coverArt?.asset?.url || '', // Use coverArt as song image
      coverArt: song.coverArt, // Pass full coverArt structure for optimization
    };
  });

  function handlePlayTrack(track: TrackCardProps & { audioUrl?: string }) {
    // Convert duration string to seconds for the store
    let durationSeconds = 0;
    if (typeof track.duration === 'string' && track.duration.includes(':')) {
      const durationParts = track.duration.split(':');
      const mins = parseInt(durationParts[0]);
      const secs = parseInt(durationParts[1]);
      if (!isNaN(mins) && !isNaN(secs)) {
        durationSeconds = mins * 60 + secs;
      }
    } else if (typeof track.duration === 'string' && !isNaN(Number(track.duration))) {
      durationSeconds = Number(track.duration);
    } else if (typeof track.duration === 'number') {
      durationSeconds = track.duration;
    }
    setCurrentTrack({ ...track, duration: durationSeconds, audioUrl: track.audioUrl });
    setIsPlaying(true);
  }

  if (loading) return <div>Loading...</div>;
  if (error || !artist) return <div>Error loading artist.</div>;

  // SEO meta tags
  const pageTitle = `${artist.name} | Barbu Music Studio`;
  const pageDescription = artist.bio || `Listen to music by ${artist.name} on Barbu Music Studio.`;
  const canonicalUrl = `https://music.barbu.es/artists/${artist.slug?.current || artist._id}`;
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
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />
        {/* Open Graph */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>
      <main className="p-8 max-w-3xl mx-auto space-y-8">
        <div className="flex items-center gap-4 mb-8">
          {artist.profileImage?.asset?.url && (
            <Image
              src={artist.profileImage.asset.url}
              alt={artist.name + ' logo'}
              width={96}
              height={96}
              className="w-24 h-24 rounded-full object-cover border-4 border-electricCyan"
            />
          )}
          <div>
            <h1 className="text-4xl font-header font-bold text-white mb-2">{artist.name}</h1>
            <p className="text-mutedPurple">{artist.bio}</p>
          </div>
        </div>

        {/* Artist Tracks */}
        <section>
          <h2 className="text-2xl font-header font-bold text-warmGray mb-6 flex items-center gap-2">
            <FaPlay className="text-electricCyan" size={24} />
            Latest Tracks
          </h2>
          {artistTracks.length === 0 ? (
            <div className="text-mutedPurple">No tracks found for this artist.</div>
          ) : (
            <div className="space-y-2">
              {artistTracks.map(({id, title, artist, duration, albumArt, isSunoAI, logo, audioUrl, songImage, coverArt}) => {
                console.log('Artist page - Rendering TrackCard with track:', {id, title, artist, duration, albumArt, isSunoAI, logo, audioUrl, songImage, coverArt});
                console.log('Artist page - Track duration being passed:', duration);
                return (
                  <div key={id} className="relative">
                    <TrackCard
                      id={id}
                      title={title}
                      artist={artist}
                      duration={duration}
                      albumArt={albumArt}
                      isSunoAI={isSunoAI}
                      logo={logo}
                      audioUrl={audioUrl}
                      songImage={songImage}
                      coverArt={coverArt}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </section>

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