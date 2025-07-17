import React from "react";
import Image from 'next/image';

export interface FeaturedTrack {
  cover: string;
  title: string;
  artist: string;
  description: string;
  isSunoAI: boolean;
}

interface FeaturedShowcaseProps {
  tracks: FeaturedTrack[];
}

export default function FeaturedShowcase({ tracks }: FeaturedShowcaseProps) {
  return (
    <div className="flex gap-6 overflow-x-auto py-4">
      {tracks.map((track, idx) => (
        <div
          key={track.title + idx}
          className="min-w-[220px] bg-cardBg rounded-card shadow-lg p-4 flex flex-col items-center border-2 border-transparent hover:border-hero-gradient transition-all group"
          style={{ borderImage: 'linear-gradient(90deg, #00F5FF 0%, #6B46C1 100%) 1' }}
        >
          <div className="w-24 h-24 rounded-lg overflow-hidden mb-3">
            <Image src={track.cover} alt={track.title + ' cover'} width={96} height={96} />
          </div>
          <div className="text-lg font-header font-bold text-warmGray mb-1 text-center">{track.title}</div>
          <div className="text-sm text-mutedPurple mb-1 text-center">{track.artist}</div>
          {track.isSunoAI && (
            <span className="mb-2 px-2 py-0.5 rounded-full text-xs font-bold bg-neonPink text-white">Suno AI</span>
          )}
          <div className="text-xs text-warmGray/70 text-center">{track.description}</div>
        </div>
      ))}
    </div>
  );
} 