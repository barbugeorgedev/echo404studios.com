"use client";
import React from 'react';
import Image from 'next/image';
import { FaPlay } from 'react-icons/fa';
import { SanityPersona } from '@/types/sanity';

interface ArtistHeaderProps {
  artist: SanityPersona;
  tracks?: Array<{
    id: string;
    title: string;
    artist: string;
    duration: string;
    albumArt?: string;
    audioUrl?: string;
  }>;
  onPlayAll?: () => void;
  className?: string;
}

export const ArtistHeader: React.FC<ArtistHeaderProps> = ({ 
  artist, 
  tracks,
  onPlayAll,
  className = "" 
}) => {
  const bannerImage = artist.bannerImage?.asset?.url;
  const profileImage = artist.profileImage?.asset?.url;
  
  const handlePlayAll = () => {
    if (onPlayAll) {
      onPlayAll();
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-card mb-8 ${className}`}>
      {/* Banner Image with Gradient Overlay */}
      {bannerImage && (
        <div className="relative h-48 md:h-64 lg:h-80 w-full">
          <Image
            src={bannerImage}
            alt={`${artist.name} banner`}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-darkBg/60 via-darkBg/40 to-darkBg/90" />
        </div>
      )}
      
      {/* Content Section */}
      <div className={`relative ${bannerImage ? '-mt-20 md:-mt-24 lg:-mt-32 px-6 pb-6 md:px-8 md:pb-8' : 'p-6 md:p-8'}`}>
        <div className="flex flex-col md:flex-row items-start md:items-end gap-4 md:gap-6">
          {/* Profile Image */}
          {profileImage && (
            <div className="relative flex-shrink-0">
              <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-electricCyan shadow-lg shadow-electricCyan/20">
                <Image
                  src={profileImage}
                  alt={`${artist.name} profile`}
                  width={192}
                  height={192}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          )}
          
          {/* Artist Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-header font-bold text-white break-words">
                {artist.name}
              </h1>
              {artist.primaryGenre && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-neonPink to-electricCyan text-white shadow-lg">
                  {artist.primaryGenre}
                </span>
              )}
            </div>
            {tracks && tracks.length > 0 && (
              <button
                onClick={handlePlayAll}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-electricCyan to-neonPink text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
                aria-label={`Play all songs by ${artist.name}`}
              >
                <FaPlay size={18} />
                Play All ({tracks.length} tracks)
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistHeader; 