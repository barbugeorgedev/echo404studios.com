import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import Image from 'next/image';

export interface ReleaseCardProps {
  cover: string;
  title: string;
  artist: string;
  date: string;
  youtubeUrl: string;
}

export default function ReleaseCard({ cover, title, artist, date, youtubeUrl }: ReleaseCardProps) {
  return (
    <div className="bg-cardBg rounded-card shadow-md p-4 flex flex-col items-center transition-transform hover:-translate-y-1 hover:shadow-lg border border-mutedPurple group cursor-pointer">
      <div className="w-24 h-24 rounded-lg overflow-hidden mb-3">
        <Image src={cover} alt={title + ' cover'} width={96} height={96} />
      </div>
      <div className="text-lg font-header font-bold text-warmGray mb-1 text-center">{title}</div>
      <div className="text-sm text-mutedPurple mb-1 text-center">{artist}</div>
      <div className="text-xs text-warmGray/70 text-center mb-2">Released: {date}</div>
      <a
        href={youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3 py-1 rounded-button bg-celestialBlue text-darkBg font-bold shadow hover:bg-neonPink hover:text-white transition-colors"
        aria-label={`Open ${title} on YouTube Music`}
      >
        <FaExternalLinkAlt size={16} /> YouTube Music
      </a>
    </div>
  );
} 