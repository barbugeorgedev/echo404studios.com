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
  // Combine style and genre, avoiding duplicates
  const genreText = style === genre ? style : `${style} • ${genre}`;
  
  return (
    <div
      className="bg-cardBg rounded-card shadow-md p-4 flex flex-col items-center transition-transform hover:-translate-y-1 hover:shadow-lg border border-mutedPurple group cursor-pointer"
      style={{ borderColor: primaryColor }}
    >
      <div className="w-20 h-20 rounded-full overflow-hidden border-4 mb-3 group-hover:border-opacity-80 transition-all" style={{ borderColor: primaryColor }}>
        <Image src={avatar} alt={name + " avatar"} width={80} height={80} className="object-cover w-full h-full" />
      </div>
      <div className="text-lg font-header font-bold text-center mb-1 transition-colors group-hover:text-opacity-90" style={{ color: primaryColor }}>{name}</div>
      <div className="text-sm text-mutedPurple mb-2 text-center capitalize">{genreText}</div>
      {latestRelease && latestRelease !== "Latest Single" && (
        <div className="text-xs text-warmGray/70 text-center">
          Latest: <span className="font-semibold text-electricCyan">{latestRelease}</span>
        </div>
      )}
    </div>
  );
} 