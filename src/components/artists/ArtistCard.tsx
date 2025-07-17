import React from "react";
import Image from 'next/image';

export interface ArtistCardProps {
  id: string;
  slug?: string;
  name: string;
  avatar: string;
  style: string;
  genre: string;
  latestRelease: string;
  primaryColor: string;
}

export default function ArtistCard({ name, avatar, style, genre, latestRelease, primaryColor }: ArtistCardProps) {
  return (
    <div
      className="bg-cardBg rounded-card shadow-md p-4 flex flex-col items-center transition-transform hover:-translate-y-1 hover:shadow-lg border border-mutedPurple group cursor-pointer"
      style={{ borderColor: primaryColor }}
    >
      <div className="w-20 h-20 rounded-full overflow-hidden border-4 mb-3" style={{ borderColor: primaryColor }}>
        <Image src={avatar} alt={name + " avatar"} width={80} height={80} className="object-cover w-full h-full" />
      </div>
      <div className="text-lg font-header font-bold text-warmGray mb-1 text-center" style={{ color: primaryColor }}>{name}</div>
      <div className="text-sm text-mutedPurple mb-1 text-center">{style} &bull; {genre}</div>
      <div className="text-xs text-warmGray/70 text-center">Latest: <span className="font-semibold text-electricCyan">{latestRelease}</span></div>
    </div>
  );
} 