import React from 'react';
import Image from 'next/image';
import { SanityPersona } from '@/types/sanity';

interface ArtistHeaderProps {
  artist: SanityPersona;
  className?: string;
}

export const ArtistHeader: React.FC<ArtistHeaderProps> = ({ 
  artist, 
  className = "" 
}) => {
  return (
    <div className={`flex items-center gap-4 mb-8 ${className}`}>
      {artist.profileImage?.asset?.url && (
        <Image
          src={artist.profileImage.asset.url}
          alt={`${artist.name} logo`}
          width={96}
          height={96}
          className="w-24 h-24 rounded-full object-cover border-4 border-electricCyan"
        />
      )}
      <div>
        <h1 className="text-4xl font-header font-bold text-white mb-2">
          {artist.name}
        </h1>
        {artist.bio && (
          <p className="text-mutedPurple">{artist.bio}</p>
        )}
      </div>
    </div>
  );
};

export default ArtistHeader; 