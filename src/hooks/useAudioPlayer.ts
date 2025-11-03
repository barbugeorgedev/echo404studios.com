import { useState, useEffect, useRef, useCallback } from 'react';

interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  loading: boolean;
  error: string | null;
}

interface UseAudioPlayerOptions {
  autoPlay?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
}

export function useAudioPlayer(options: UseAudioPlayerOptions = {}) {
  const {
    autoPlay = false,
    preload = 'metadata',
  } = options;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canPlayHandlerRef = useRef<(() => void) | null>(null);
  const [state, setState] = useState<AudioPlayerState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.7,
    muted: false,
    loading: false,
    error: null,
  });

  // Configure the audio element once available
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.preload = preload;
      // Set crossOrigin to allow CORS playback from CDNs if needed
      audio.crossOrigin = 'anonymous';
      // Ensure no autoplay unless explicitly managed
      audio.autoplay = false;
    } catch {}
  }, [preload]);

  // Attach event listeners to the DOM <audio> element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setState(prev => ({ ...prev, duration: audio.duration, loading: false }));
    };
    const handleTimeUpdate = () => setState(prev => ({ ...prev, currentTime: audio.currentTime }));
    const handlePlay = () => {
      setState(prev => ({ ...prev, isPlaying: true, loading: false }));
    };
    const handlePause = () => {
      setState(prev => ({ ...prev, isPlaying: false }));
    };
    const handleEnded = () => setState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
    const handleError = (error: Event) => {
      console.error('Audio error event:', error);
      setState(prev => ({ ...prev, error: 'Failed to load audio', loading: false }));
    };
    const handleLoadStart = () => {
      setState(prev => ({ ...prev, loading: true, error: null }));
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audio.addEventListener('loadstart', handleLoadStart);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('loadstart', handleLoadStart);
    };
  }, [audioRef.current]);

  const loadAudio = useCallback((src: string) => {
    const audio = audioRef.current;
    if (audio) {
      // Set attributes before source
      try {
        audio.preload = preload;
        audio.crossOrigin = 'anonymous';
        audio.autoplay = false;
      } catch {}

      // Stop current playback and reset position
      try {
        audio.pause();
      } catch {}
      try {
        audio.currentTime = 0;
      } catch {}

      // Clear any pending canplay handler
      if (canPlayHandlerRef.current) {
        audio.removeEventListener('canplay', canPlayHandlerRef.current);
        canPlayHandlerRef.current = null;
      }

      // Set new source
      audio.src = src;

      if (autoPlay) {
        const handleCanPlay = () => {
          audio.removeEventListener('canplay', handleCanPlay);
          audio.play().catch((error) => {
            console.error('AutoPlay failed:', error);
            setState(prev => ({ ...prev, isPlaying: false, error: 'Failed to play audio' }));
          });
        };
        audio.addEventListener('canplay', handleCanPlay);
      }
    }
  }, [autoPlay, preload]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      // If audio is already ready (readyState >= 2 for HAVE_CURRENT_DATA), play immediately
      if (audio.readyState >= 2) {
        audio.play().catch((error) => {
          console.error('Audio play() failed:', error);
          setState(prev => ({ ...prev, isPlaying: false, error: 'Failed to play audio' }));
        });
      } else {
        // Wait for canplay event - clean up any existing listener first
        if (canPlayHandlerRef.current) {
          audio.removeEventListener('canplay', canPlayHandlerRef.current);
        }
        const handleCanPlay = () => {
          audio.removeEventListener('canplay', handleCanPlay);
          canPlayHandlerRef.current = null;
          audio.play().catch((error) => {
            console.error('Audio play() failed:', error);
            setState(prev => ({ ...prev, isPlaying: false, error: 'Failed to play audio' }));
          });
        };
        canPlayHandlerRef.current = handleCanPlay;
        audio.addEventListener('canplay', handleCanPlay);
      }
    }
  }, []);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (state.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [state.isPlaying, play, pause]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = time;
    }
  }, []);

  const setVolume = useCallback((volume: number) => {
    const newVolume = Math.max(0, Math.min(1, volume));
    setState(prev => ({ ...prev, volume: newVolume }));
    const audio = audioRef.current;
    if (audio) {
      audio.volume = newVolume;
    }
  }, []);

  const setMuted = useCallback((muted: boolean) => {
    setState(prev => ({ ...prev, muted }));
    const audio = audioRef.current;
    if (audio) {
      audio.muted = muted;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted(!state.muted);
  }, [state.muted, setMuted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = '';
      }
    };
  }, []);

  return {
    ...state,
    loadAudio,
    play,
    pause,
    togglePlay,
    seek,
    setVolume,
    setMuted,
    toggleMute,
    audioRef,
  };
} 