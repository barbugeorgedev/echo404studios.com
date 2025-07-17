import React, { useState } from "react";
import { FaPlay, FaPause, FaMusic } from "react-icons/fa";
import { useAppStore } from "@/lib/store";
import Image from 'next/image';
import { formatDuration } from "@/lib/utils";
import { useAudioDuration } from "@/components/ui/AudioDurationCalculator";

export interface TrackCardProps {
  albumArt?: string;
  title: string;
  artist: string;
  duration: string;
  isSunoAI: boolean;
  genre?: string;
  id: string;
  logo?: string;
  audioUrl?: string;
  songImage?: string; // Additional song image prop
  coverArt?: {
    asset?: {
      url?: string;
    };
    hotspot?: {
      x?: number;
      y?: number;
    };
  }; // Sanity coverArt structure
}

export default function TrackCard({ 
  albumArt, 
  title, 
  artist, 
  duration, 
  isSunoAI, 
  id, 
  logo, 
  audioUrl,
  songImage,
  coverArt 
}: TrackCardProps) {
  const { setCurrentTrack, setIsPlaying, currentTrack, isPlaying } = useAppStore();

  const [imgError, setImgError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  console.log('TrackCard received duration:', duration, 'Type:', typeof duration);

  // Use the audio duration hook to calculate duration from audio URL if needed
  const calculatedDuration = useAudioDuration(
    audioUrl, 
    duration === '0:00' || duration === null || duration === undefined ? undefined : duration
  );

  // Display duration - use calculated duration if available, otherwise use passed duration
  const displayDuration = calculatedDuration || duration || '0:00';
  console.log('Final displayDuration:', displayDuration);

  const isCurrent = currentTrack && currentTrack.id === id;

  // Determine which image to use (priority: songImage > coverArt > albumArt)
  const displayImage = songImage || coverArt?.asset?.url || albumArt;

  const handlePlayPause = () => {
    // If this track is current and playing, pause it
    if (isCurrent && isPlaying) {
      setIsPlaying(false);
    } else {
      // Convert duration string to seconds for the store
      let durationSeconds = 0;
      if (typeof displayDuration === 'string' && displayDuration.includes(':')) {
        const durationParts = displayDuration.split(':');
        const mins = parseInt(durationParts[0]);
        const secs = parseInt(durationParts[1]);
        if (!isNaN(mins) && !isNaN(secs)) {
          durationSeconds = mins * 60 + secs;
        }
      } else if (typeof displayDuration === 'string' && !isNaN(Number(displayDuration))) {
        durationSeconds = Number(displayDuration);
      } else if (typeof displayDuration === 'number') {
        durationSeconds = displayDuration;
      }
      
      // Set the new track (this will automatically stop the previous track)
      setCurrentTrack({
        id: id || title,
        title,
        artist,
        duration: durationSeconds,
        albumArt: displayImage || '',
        isSunoAI,
        audioUrl,
      });
      
      // Start playing the new track
      setIsPlaying(true);
    }
  };

  const handleImageLoad = () => {
    setImageLoading(false);
    setImgError(false);
  };

  const handleImageError = () => {
    setImgError(true);
    setImageLoading(false);
  };

  // Generate optimized Sanity image URL if available
  const getOptimizedImageUrl = (url?: string) => {
    if (!url) return '';
    
    // If it's already a Sanity URL, add optimization parameters
    if (url.includes('cdn.sanity.io')) {
      const params = new URLSearchParams({
        w: '112', // 56px * 2 for retina
        h: '112',
        fit: 'crop',
        crop: 'center',
        auto: 'format',
        q: '80'
      });
      
      // Add hotspot crop if available
      if (coverArt?.hotspot) {
        const { x, y } = coverArt.hotspot;
        if (x !== undefined && y !== undefined) {
          params.set('crop', 'focalpoint');
          params.set('fp-x', x.toString());
          params.set('fp-y', y.toString());
        }
      }
      
      return `${url}?${params.toString()}`;
    }
    
    return url;
  };

  const optimizedImageUrl = getOptimizedImageUrl(displayImage);

  return (
    <div className="bg-cardBg rounded-card shadow p-3 flex items-center gap-4 border border-mutedPurple hover:shadow-lg transition-transform hover:-translate-y-1 cursor-pointer">
      <div className="w-14 h-14 rounded-lg overflow-hidden relative group">
        {imgError || !displayImage ? (
          <div className="w-full h-full bg-cardBg flex items-center justify-center text-2xl">
            <FaMusic className="text-mutedPurple" />
          </div>
        ) : (
          <>
            {imageLoading && (
              <div className="absolute inset-0 bg-cardBg flex items-center justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-electricCyan"></div>
              </div>
            )}
            <Image 
              src={optimizedImageUrl} 
              alt={`${title} by ${artist} cover art`}
              width={56} 
              height={56} 
              className={`object-cover w-full h-full transition-opacity duration-200 ${
                imageLoading ? 'opacity-0' : 'opacity-100'
              }`}
              onLoad={handleImageLoad}
              onError={handleImageError}
              priority={false}
              sizes="56px"
            />
          </>
        )}
        <button
          onClick={handlePlayPause}
          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
          aria-label={isCurrent && isPlaying ? `Pause ${title}` : `Play ${title}`}
        >
          {isCurrent && isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
        </button>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-header font-bold text-warmGray truncate">{title}</span>
          {isSunoAI && (
            <span className="ml-1 px-2 py-0.5 rounded-full text-xs font-bold bg-neonPink text-white">Suno AI</span>
          )}
          {/* Artist logo if provided */}
          {logo && (
            <Image
              src={logo}
              alt={`${artist} logo`}
              width={24}
              height={24}
              className="rounded-full border border-mutedPurple"
              onError={(e) => {
                // Hide logo on error
                e.currentTarget.style.display = 'none';
              }}
            />
          )}
        </div>
        <div className="text-sm text-mutedPurple truncate">{artist}</div>
      </div>
      <div className="text-xs text-warmGray/70 font-mono w-12 text-right">{displayDuration}</div>
    </div>
  );
} 