import React from 'react';
import TrackCard, { TrackCardProps } from '@/components/studio/TrackCard';
import { Track } from '@/types/track';

interface TrackListProps {
  tracks: Track[] | TrackCardProps[];
  className?: string;
  emptyMessage?: string;
}

export const TrackList: React.FC<TrackListProps> = ({
  tracks,
  className = '',
  emptyMessage = 'No tracks found.'
}) => {
  if (tracks.length === 0) {
    return (
      <div className={`text-mutedPurple text-center py-8 ${className}`}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {tracks.map((track) => (
        <div key={`${track.title}-${track.artist}`} className="relative">
          <TrackCard {...track} />
        </div>
      ))}
    </div>
  );
};

export default TrackList; 