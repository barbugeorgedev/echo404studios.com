"use client";
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaVolumeUp, FaVolumeMute, FaList, FaDownload } from "react-icons/fa";
import { useAppStore } from "@/lib/store";
import Image from 'next/image';
import { useEffect } from "react";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";

export default function BottomPlayerBar() {
  const {
    currentTrack,
    isPlaying,
    volume,
    muted,
    setIsPlaying,
    setVolume,
    setMuted,
    setProgress,
    setDuration,
    playNext,
    playPrevious,
    repeat,
    playlist,
    setIsPlaylistDrawerOpen,
  } = useAppStore();

  const {
    play,
    pause,
    seek,
    setVolume: setAudioVolume,
    setMuted: setAudioMuted,
    loadAudio,
    currentTime,
    duration: audioDuration,
    audioRef,
  } = useAudioPlayer({ autoPlay: false });

  // Load audio when track changes
  useEffect(() => {
    if (currentTrack?.audioUrl) {
      loadAudio(currentTrack.audioUrl);
      setAudioVolume(volume);
      setAudioMuted(muted);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack?.audioUrl]);

  // Sync play/pause
  useEffect(() => {
    // Small delay to ensure audio is loaded
    const timeoutId = setTimeout(() => {
      if (isPlaying) {
        play();
      } else {
        pause();
      }
    }, 0);
    
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  // Sync volume/mute
  useEffect(() => {
    setAudioVolume(volume);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [volume]);
  useEffect(() => {
    setAudioMuted(muted);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted]);

  // Remove store's progress/duration from UI logic
  // Use only currentTime and audioDuration from the hook
  const elapsed = typeof currentTime === 'number' && !isNaN(currentTime) && currentTime >= 0 ? currentTime : 0;
  const displayDuration = typeof audioDuration === 'number' && !isNaN(audioDuration) && audioDuration > 0 ? audioDuration : 0;

  // When user seeks, update both audio and store
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = Math.floor(percentage * displayDuration);
    seek(newTime);
    setProgress(newTime); // Optionally keep this for store sync
  };

  // Only update store's duration when audio changes
  useEffect(() => {
    setDuration(audioDuration);
  }, [audioDuration, setDuration]);

  // Only update store's progress when track changes
  useEffect(() => {
    setProgress(0);
  }, [currentTrack?.audioUrl, setProgress]);

  // Handle song ending - support repeat mode
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => {
      if (repeat === 'one') {
        // Repeat single song - restart current track
        audio.currentTime = 0;
        setIsPlaying(true); // Ensure store state is updated
        play();
      } else if (repeat === 'all') {
        // Repeat all - go to next
        playNext();
      } else {
        // No repeat - just stop
        setIsPlaying(false);
      }
    };
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioRef.current, setIsPlaying, repeat, playNext, play]);

  if (!currentTrack) return null;

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value) / 100;
    setVolume(newVolume);
    setAudioVolume(newVolume);
  };

  const handleDownload = async () => {
    if (!currentTrack?.audioUrl) return;
    
    try {
      // Fetch the audio file as a blob to avoid CORS issues
      const response = await fetch(currentTrack.audioUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `${currentTrack.artist} - ${currentTrack.title}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the blob URL
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <footer className="sticky bottom-0 z-30 h-20 bg-darkBg/95 border-t border-mutedPurple flex items-center px-6 justify-between shadow-inner backdrop-blur">
      {/* Hidden audio element for accessibility */}
      <audio ref={audioRef} style={{ display: 'none' }} />
      <div className="flex items-center gap-4 w-1/3 min-w-0">
        <div className="w-14 h-14 bg-cardBg rounded-lg flex items-center justify-center overflow-hidden">
          {currentTrack?.albumArt ? (
            <Image src={currentTrack.albumArt} alt="Album art" width={56} height={56} />
          ) : (
            <div className="text-2xl">🎵</div>
          )}
        </div>
        <div className="min-w-0">
          <div className="truncate font-header text-warmGray">
            {currentTrack?.title || "No track selected"}
          </div>
          <div className="truncate text-sm text-mutedPurple">
            {currentTrack?.artist || "Unknown artist"}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center w-1/3">
        <div className="flex items-center gap-4 mb-1">
          <FaStepBackward 
            className="hover:text-electricCyan transition-colors cursor-pointer" 
            size={22}
            onClick={playPrevious}
          />
          {isPlaying ? (
            <FaPause className="hover:text-electricCyan transition-colors cursor-pointer" size={28} onClick={() => setIsPlaying(false)} />
          ) : (
            <FaPlay className="hover:text-electricCyan transition-colors cursor-pointer" size={28} onClick={() => setIsPlaying(true)} />
          )}
          <FaStepForward 
            className="hover:text-electricCyan transition-colors cursor-pointer" 
            size={22}
            onClick={playNext}
          />
        </div>
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-warmGray">{formatTime(elapsed)}</span>
          <div 
            className="flex-1 h-2 bg-cardBg rounded-full overflow-hidden cursor-pointer"
            onClick={handleProgressClick}
          >
            <div 
              className="h-full bg-electricCyan transition-all duration-300" 
              style={{ width: `${displayDuration > 0 ? (elapsed / displayDuration) * 100 : 0}%` }} 
            />
          </div>
          <span className="text-xs text-warmGray">{formatTime(displayDuration)}</span>
        </div>
      </div>
      <div className="flex items-center gap-4 w-1/3 justify-end">
        {/* Download button - hidden until login is implemented */}
        {false && currentTrack?.audioUrl && (
          <button
            onClick={handleDownload}
            className="hover:text-electricCyan transition-colors cursor-pointer"
            aria-label="Download current track"
            title="Download current track"
          >
            <FaDownload size={20} />
          </button>
        )}
        <button
          onClick={() => setIsPlaylistDrawerOpen(true)}
          className="relative hover:text-electricCyan transition-colors cursor-pointer"
          aria-label="Show playlist"
          title="Show playlist"
        >
          <FaList size={22} />
          {playlist.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-electricCyan text-darkBg text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {playlist.length > 99 ? '99+' : playlist.length}
            </span>
          )}
        </button>
        <div className="flex items-center gap-2">
          {muted ? (
            <FaVolumeMute className="hover:text-neonPink transition-colors cursor-pointer" size={22} onClick={() => { setMuted(false); setAudioMuted(false); }} />
          ) : (
            <FaVolumeUp className="hover:text-electricCyan transition-colors cursor-pointer" size={22} onClick={() => { setMuted(true); setAudioMuted(true); }} />
          )}
          <input
            type="range"
            min={0}
            max={100}
            value={volume * 100}
            onChange={handleVolumeChange}
            className="w-24 accent-electricCyan bg-cardBg rounded-full h-1"
          />
        </div>
      </div>
    </footer>
  );
} 