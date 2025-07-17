import React from "react";
import ArtistCard, { ArtistCardProps } from "./ArtistCard";
import Link from 'next/link';

interface ArtistGridProps {
  artists: ArtistCardProps[];
}

export default function ArtistGrid({ artists }: ArtistGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-4">
      {artists.map((artist) => (
        <Link key={artist.id} href={`/artists/${artist.slug || artist.id}`} className="block group">
          <ArtistCard {...artist} />
        </Link>
      ))}
    </div>
  );
} 