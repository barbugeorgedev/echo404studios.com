import React from 'react';
import TrackCard from '@/components/studio/TrackCard';
import { Track, TrackCardProps } from '@/types/track';

interface TrackListProps {
  tracks: Track[] | TrackCardProps[];
  className?: string;
  emptyMessage?: string;
  contextTracks?: TrackCardProps[];
  contextTitle?: string;
}

export const TrackList: React.FC<TrackListProps> = ({
  tracks,
  className = '',
  emptyMessage = 'No tracks found.',
  contextTracks,
  contextTitle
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
          <TrackCard {...track} contextTracks={contextTracks} contextTitle={contextTitle} />
        </div>
      ))}
    </div>
  );
};

export default TrackList; 