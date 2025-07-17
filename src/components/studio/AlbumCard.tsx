import React from "react";
import { FaPlay } from "react-icons/fa";
import Image from 'next/image';

export interface AlbumCardProps {
  cover: string;
  title: string;
  artist: string;
  year: number;
  trackCount: number;
  onPlay?: () => void;
}

export default function AlbumCard({ cover, title, artist, year, trackCount, onPlay }: AlbumCardProps) {
  return (
    <div className="bg-cardBg rounded-card shadow-md p-4 flex flex-col items-center transition-transform hover:-translate-y-1 hover:shadow-lg border border-mutedPurple group cursor-pointer">
      <div className="w-28 h-28 rounded-lg overflow-hidden mb-3">
        <Image src={cover} alt={title + ' cover'} width={112} height={112} />
      </div>
      <div className="text-lg font-header font-bold text-warmGray mb-1 text-center">{title}</div>
      <div className="text-sm text-mutedPurple mb-1 text-center">{artist} &bull; {year}</div>
      <div className="text-xs text-warmGray/70 text-center mb-2">{trackCount} tracks</div>
      <button
        className="flex items-center gap-2 px-4 py-1 rounded-button bg-electricCyan text-darkBg font-bold shadow hover:bg-deepPurple transition-colors"
        onClick={onPlay}
        aria-label={`Play ${title}`}
      >
        <FaPlay size={18} /> Play
      </button>
    </div>
  );
} 