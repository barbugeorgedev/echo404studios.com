"use client";
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaVolumeUp, FaVolumeMute } from "react-icons/fa";
import { useAppStore } from "@/lib/store";
import Image from 'next/image';
import { useEffect, useRef } from "react";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";

export default function BottomPlayerBar() {
  const {
    currentTrack,
    isPlaying,
    volume,
    muted,
    progress,
    duration,
    setIsPlaying,
    setVolume,
    setMuted,
    setProgress,
    setDuration,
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
    isPlaying: audioIsPlaying,
    volume: audioVolume,
    muted: audioMuted,
    audioRef,
  } = useAudioPlayer({ autoPlay: false });

  // Load audio when track changes
  useEffect(() => {
    if (currentTrack?.audioUrl) {
      loadAudio(currentTrack.audioUrl);
      setAudioVolume(volume);
      setAudioMuted(muted);
      if (isPlaying) play();
    }
  }, [currentTrack?.audioUrl]);

  // Sync play/pause
  useEffect(() => {
    if (isPlaying) {
      play();
    } else {
      pause();
    }
  }, [isPlaying]);

  // Sync volume/mute
  useEffect(() => {
    setAudioVolume(volume);
  }, [volume]);
  useEffect(() => {
    setAudioMuted(muted);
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

  // Ensure play button returns after song ends
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audioRef.current, setIsPlaying]);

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
          <FaStepBackward className="hover:text-electricCyan transition-colors cursor-pointer" size={22} />
          {isPlaying ? (
            <FaPause className="hover:text-electricCyan transition-colors cursor-pointer" size={28} onClick={() => setIsPlaying(false)} />
          ) : (
            <FaPlay className="hover:text-electricCyan transition-colors cursor-pointer" size={28} onClick={() => setIsPlaying(true)} />
          )}
          <FaStepForward className="hover:text-electricCyan transition-colors cursor-pointer" size={22} />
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