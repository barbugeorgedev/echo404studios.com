import React from 'react';
import { FaPlay } from 'react-icons/fa';
import StyleFilter from '@/components/ui/StyleFilter';
import TrackList from '@/components/tracks/TrackList';
import LoadingState from '@/components/ui/LoadingState';
import ErrorState from '@/components/ui/ErrorState';
import { Track, TrackCardProps } from '@/types/track';
import { ApolloError } from '@apollo/client';

interface TracksPageLayoutProps {
  title: string;
  tracks: Track[] | TrackCardProps[];
  genres: string[];
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
  loading: boolean;
  error: ApolloError | undefined;
  emptyMessage?: string;
  showGenreFilter?: boolean;
  className?: string;
  contextTracks?: TrackCardProps[];
  contextTitle?: string;
}

export const TracksPageLayout: React.FC<TracksPageLayoutProps> = ({
  title,
  tracks,
  genres,
  selectedGenre,
  onGenreChange,
  loading,
  error,
  emptyMessage = "No tracks found.",
  showGenreFilter = true,
  className = "",
  contextTracks,
  contextTitle
}) => {
  if (loading) {
    return <LoadingState message="Loading tracks..." />;
  }

  if (error) {
    return <ErrorState error={error} message="Failed to load tracks." />;
  }

  return (
    <div className={className}>
      <div className="flex items-center gap-4 mb-8">
        <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
        <FaPlay className="text-electricCyan" size={24} />
        <h2 className="text-2xl font-header font-bold text-warmGray">{title}</h2>
      </div>
      
      {showGenreFilter && genres.length > 1 && (
        <div className="mb-8">
          <StyleFilter
            styles={genres}
            selected={selectedGenre}
            onSelect={onGenreChange}
          />
        </div>
      )}
      
      <TrackList 
        tracks={tracks}
        emptyMessage={emptyMessage}
        contextTracks={contextTracks}
        contextTitle={contextTitle}
      />
    </div>
  );
};

export default TracksPageLayout; 