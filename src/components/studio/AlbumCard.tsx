"use client";
import React from "react";
import { FaPlay } from "react-icons/fa";
import Image from 'next/image';
import { useAppStore } from '@/lib/store';
import { durationFormatter } from '@/lib/transformers';

export interface AlbumCardProps {
  id: string;
  cover: string;
  title: string;
  artist: string;
  artistId?: string;
  year?: number;
  trackCount: number;
  songs?: Array<{
    _id?: string;
    title?: string;
    audioFile?: { asset?: { url?: string } };
    duration?: number | string;
    slug?: { current?: string };
  }>;
  slug?: string;
  onPlay?: () => void;
}

export default function AlbumCard({ 
  id, 
  cover, 
  title, 
  artist, 
  year, 
  trackCount, 
  songs = [],
  onPlay 
}: AlbumCardProps) {
  const { setPlaylist, setCurrentTrack, setIsPlaying } = useAppStore();

  const handlePlayAlbum = () => {
    if (onPlay) {
      onPlay();
      return;
    }

    // Convert album songs to playable tracks
    if (!songs || songs.length === 0) return;
    
    const playableTracks = songs
      .filter(song => song.audioFile?.asset?.url)
      .map((song, index) => {
        const duration = typeof song.duration === 'string' 
          ? durationFormatter.parse(song.duration) 
          : (typeof song.duration === 'number' ? song.duration : 0);
        
        return {
          id: song._id || `${id}-${index}`,
          title: song.title || 'Unknown Track',
          artist: artist,
          duration: duration,
          albumArt: cover,
          audioUrl: song.audioFile?.asset?.url || '',
        };
      });

    if (playableTracks.length > 0) {
      setPlaylist(playableTracks, title);
      setCurrentTrack(playableTracks[0]);
      setIsPlaying(true);
    }
  };

  const displayYear = year || new Date().getFullYear();

  return (
    <div className="bg-cardBg rounded-card shadow-md p-4 flex flex-col items-center transition-transform hover:-translate-y-1 hover:shadow-lg border border-mutedPurple group cursor-pointer">
      <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-3 bg-cardBg">
        <Image src={cover || '/api/placeholder/300/300?text=' + encodeURIComponent(title.charAt(0))} alt={title + ' cover'} width={300} height={300} className="object-cover w-full h-full" />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={handlePlayAlbum}
            className="p-4 rounded-full bg-electricCyan/90 hover:bg-electricCyan transition-colors"
            aria-label={`Play ${title}`}
          >
            <FaPlay size={24} className="text-darkBg" />
          </button>
        </div>
      </div>
      <div className="text-lg font-header font-bold text-warmGray mb-1 text-center line-clamp-2">{title}</div>
      <div className="text-sm text-mutedPurple mb-1 text-center">{artist}</div>
      <div className="text-xs text-warmGray/70 text-center mb-2">{displayYear} • {trackCount} {trackCount === 1 ? 'track' : 'tracks'}</div>
    </div>
  );
} 