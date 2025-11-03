import React, { useState } from "react";
import { FaPlay, FaPause, FaMusic, FaDownload } from "react-icons/fa";
import { useAppStore } from "@/lib/store";
import Image from 'next/image';
import { useAudioDuration } from "@/components/ui/AudioDurationCalculator";
import { TrackCardProps } from "@/types/track";
import { getOptimizedImageUrl, transformTrackToPlayable } from "@/lib/transformers";

export default function TrackCard({ 
  albumArt, 
  title, 
  artist, 
  duration, 
  id, 
  logo, 
  audioUrl,
  songImage,
  coverArt,
  contextTracks,
  contextTitle
}: TrackCardProps) {
  const { setPlaylist, setCurrentTrack, setIsPlaying, currentTrack, isPlaying } = useAppStore();

  const [imgError, setImgError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Use the audio duration hook to calculate duration from audio URL if needed
  const calculatedDuration = useAudioDuration(
    audioUrl, 
    duration === '0:00' || duration === null || duration === undefined ? undefined : duration
  );

  // Display duration - use calculated duration if available, otherwise use passed duration
  const displayDuration = calculatedDuration || duration || '0:00';

  const isCurrent = currentTrack && currentTrack.id === id;

  // Determine which image to use (priority: songImage > coverArt > albumArt)
  const displayImage = songImage || coverArt?.asset?.url || albumArt;

  const handlePlayPause = () => {
    // If no audio URL, do nothing
    if (!audioUrl) return;
    
    // If this track is current and playing, pause it
    if (isCurrent && isPlaying) {
      setIsPlaying(false);
    } else {
      // Transform track to playable format for store
      const playableTrack = transformTrackToPlayable({
        id,
        title,
        artist,
        duration: displayDuration,
        albumArt: displayImage,
        audioUrl,
      });
      
      // If a different track is playing, pause first before switching
      if (isPlaying && currentTrack && currentTrack.id !== id) {
        setIsPlaying(false);
        // Wait a tick for pause to process, then switch tracks
        requestAnimationFrame(() => {
          if (contextTracks && contextTracks.length > 0) {
            const playableContextTracks = contextTracks
              .filter(track => track.audioUrl)
              .map(track => transformTrackToPlayable(track));
            
            setPlaylist(playableContextTracks, contextTitle);
            setCurrentTrack(playableTrack);
            setIsPlaying(true);
          } else {
            setCurrentTrack(playableTrack);
            setIsPlaying(true);
          }
        });
      } else {
        // No track playing or same track, proceed normally
        // If context tracks are provided (like from an artist page), set them as playlist
        if (contextTracks && contextTracks.length > 0) {
          const playableContextTracks = contextTracks
            .filter(track => track.audioUrl)
            .map(track => transformTrackToPlayable(track));
          
          setPlaylist(playableContextTracks, contextTitle);
          setCurrentTrack(playableTrack);
          setIsPlaying(true);
        } else {
          // Otherwise, use the default behavior (setCurrentTrack will handle playlist)
          setCurrentTrack(playableTrack);
          setIsPlaying(true);
        }
      }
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

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the play action
    
    if (!audioUrl) return;
    
    try {
      // Fetch the audio file as a blob to avoid CORS issues
      const response = await fetch(audioUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `${artist} - ${title}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the blob URL
      window.URL.revokeObjectURL(blobUrl);
      
      // TODO: Track download analytics if you want to implement the trackDownload mutation
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const optimizedImageUrl = getOptimizedImageUrl(displayImage, coverArt);

  return (
    <div className="bg-cardBg rounded-card shadow p-3 flex items-center gap-4 border border-mutedPurple hover:shadow-lg transition-transform hover:-translate-y-1 cursor-pointer group">
      <div className="w-14 h-14 rounded-lg overflow-hidden relative group/image">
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
          className="absolute inset-0 bg-black/50 opacity-0 group-hover/image:opacity-100 transition-opacity flex items-center justify-center"
          aria-label={isCurrent && isPlaying ? `Pause ${title}` : `Play ${title}`}
        >
          {isCurrent && isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
        </button>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-header font-bold text-warmGray truncate">{title}</span>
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
      <div className="flex items-center gap-2">
        <div className="text-xs text-warmGray/70 font-mono w-12 text-right">{displayDuration}</div>
        {/* Download button - hidden until login is implemented */}
        {false && audioUrl && (
          <button
            onClick={handleDownload}
            className="p-2 rounded-full bg-electricCyan/20 text-electricCyan hover:bg-electricCyan hover:text-darkBg transition-colors opacity-0 group-hover:opacity-100"
            aria-label={`Download ${title}`}
            title={`Download ${title}`}
          >
            <FaDownload size={14} />
          </button>
        )}
      </div>
    </div>
  );
} 