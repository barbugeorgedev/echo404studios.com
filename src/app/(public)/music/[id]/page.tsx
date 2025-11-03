"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@apollo/client";
import { gql } from "graphql-tag";
import TrackCard from "@/components/studio/TrackCard";
import LoadingState from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";
import SEOHead from "@/components/ui/SEOHead";
import { APP_NAME, APP_URL, ERROR_MESSAGES, LOADING_MESSAGES } from "@/lib/constants";

const GET_SONG_BY_ID = gql`
  query GetSongById($id: ID!) {
    song(id: $id) {
      _id
      title
      duration
      genre
      coverArt {
        asset {
          url
        }
        hotspot {
          x
          y
        }
      }
      audioFile {
        asset {
          url
        }
      }
      persona {
        _id
        name
        profileImage {
          asset {
            url
          }
        }
      }
    }
  }
`;

export default function MusicTrackPage() {
  const params = useParams();
  const trackId = params.id as string;

  const { data, loading, error } = useQuery(GET_SONG_BY_ID, {
    variables: { id: trackId },
    skip: !trackId,
  });

  if (loading) return <LoadingState message={LOADING_MESSAGES.TRACKS} />;
  if (error || !data?.song) return <ErrorState error={error} message={ERROR_MESSAGES.LOADING_TRACKS} />;

  const track = data.song;
  const artist = track.persona;

  // SEO meta tags
  const pageTitle = `${track.title} by ${artist?.name || 'Unknown Artist'} | ${APP_NAME}`;
  const pageDescription = `Listen to ${track.title} by ${artist?.name || 'Unknown Artist'} on ${APP_NAME}.`;
  const canonicalUrl = `${APP_URL}/music/${trackId}`;
  const ogImage = track.coverArt?.asset?.url || '/api/placeholder/300/300?text=' + encodeURIComponent(track.title.charAt(0));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicRecording',
    'name': track.title,
    'byArtist': {
      '@type': 'MusicGroup',
      'name': artist?.name || 'Unknown Artist'
    },
    'duration': track.duration,
    'genre': track.genre,
    'url': canonicalUrl,
    'image': ogImage,
  };

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        ogImage={ogImage}
        ogType="music.song"
        jsonLd={jsonLd}
      />
      <main className="p-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-header font-bold text-warmGray mb-2">
            {track.title}
          </h1>
          {artist && (
            <p className="text-xl text-mutedPurple">
              by {artist.name}
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <TrackCard
            id={track._id}
            title={track.title}
            artist={artist?.name || 'Unknown Artist'}
            duration={track.duration || '0:00'}
            albumArt={track.coverArt?.asset?.url}
            audioUrl={track.audioFile?.asset?.url}
            coverArt={track.coverArt}
            logo={artist?.profileImage?.asset?.url}
          />
        </div>

        {track.genre && (
          <div className="text-center">
            <span className="inline-block px-4 py-2 bg-cardBg rounded-full text-mutedPurple border border-mutedPurple">
              {track.genre}
            </span>
          </div>
        )}
      </main>
    </>
  );
} 