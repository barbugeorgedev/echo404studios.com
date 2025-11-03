"use client";
import React, { useState } from "react";
import { FaExternalLinkAlt, FaPlay, FaPause, FaMusic } from "react-icons/fa";
import Image from 'next/image';
import { useAppStore } from "@/lib/store";
import { transformTrackToPlayable } from "@/lib/transformers";

export interface ReleaseCardProps {
  id: string;
  cover: string;
  title: string;
  artist: string;
  date: string;
  youtubeUrl?: string;
  audioUrl?: string;
  duration?: string;
}

export default function ReleaseCard({ id, cover, title, artist, date, youtubeUrl, audioUrl, duration }: ReleaseCardProps) {
  const { setCurrentTrack, setIsPlaying, currentTrack, isPlaying } = useAppStore();
  const [imgError, setImgError] = useState(false);
  
  const isCurrent = currentTrack && currentTrack.id === id;

  const handlePlayPause = () => {
    if (!audioUrl) return;
    
    if (isCurrent && isPlaying) {
      setIsPlaying(false);
    } else {
      // Transform track to playable format for store
      const playableTrack = transformTrackToPlayable({
        id,
        title,
        artist,
        duration: duration || '0:00',
        albumArt: cover,
        audioUrl,
      });
      
      // If a different track is playing, pause first before switching
      if (isPlaying && currentTrack && currentTrack.id !== id) {
        setIsPlaying(false);
        // Wait a tick for pause to process, then switch tracks
        requestAnimationFrame(() => {
          setCurrentTrack(playableTrack);
          setIsPlaying(true);
        });
      } else {
        // No track playing or same track, proceed normally
        setCurrentTrack(playableTrack);
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="bg-cardBg rounded-card shadow-md p-4 flex flex-col items-center transition-transform hover:-translate-y-1 hover:shadow-lg border border-mutedPurple group">
      <div className="w-24 h-24 rounded-lg overflow-hidden mb-3 relative">
        {imgError || !cover ? (
          <div className="w-full h-full bg-cardBg flex items-center justify-center text-2xl">
            <FaMusic className="text-mutedPurple" />
          </div>
        ) : (
          <Image 
            src={cover} 
            alt={title + ' cover'} 
            width={96} 
            height={96}
            className="object-cover"
            onError={() => setImgError(true)}
          />
        )}
        {audioUrl && (
          <button
            onClick={handlePlayPause}
            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
            aria-label={isCurrent && isPlaying ? `Pause ${title}` : `Play ${title}`}
          >
            {isCurrent && isPlaying ? <FaPause size={24} /> : <FaPlay size={24} />}
          </button>
        )}
      </div>
      <div className="text-lg font-header font-bold text-warmGray mb-1 text-center">{title}</div>
      <div className="text-sm text-mutedPurple mb-1 text-center">{artist}</div>
      <div className="text-xs text-warmGray/70 text-center mb-2">Released: {date}</div>
      {youtubeUrl && (
        <a
          href={youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-1 rounded-button bg-celestialBlue text-darkBg font-bold shadow hover:bg-neonPink hover:text-white transition-colors"
          aria-label={`Open ${title} on YouTube Music`}
        >
          <FaExternalLinkAlt size={16} /> YouTube Music
        </a>
      )}
    </div>
  );
} 