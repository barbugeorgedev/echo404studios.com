import { create } from 'zustand';

interface Track {
  id: string;
  title: string;
  artist: string;
  duration: number;
  albumArt?: string;
  isSunoAI: boolean;
  audioUrl?: string;
}

interface Artist {
  id: string;
  name: string;
  style: string;
  description: string;
  primaryColor: string;
  genre: string;
  sunoPromptStyle: string;
  totalTracks?: number;
  totalAlbums?: number;
  latestRelease?: string;
  avatar?: string;
  profileImage?: {
    asset?: {
      url?: string;
    };
  };
  slug?: {
    current?: string;
  };
}

interface Release {
  id: string;
  cover: string;
  title: string;
  artist: string;
  date: string;
  youtubeUrl: string;
  genre: string;
  isSunoAI: boolean;
}

interface FeaturedTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
  description: string;
  isSunoAI: boolean;
  plays: number;
}

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  muted: boolean;
  progress: number;
  duration: number;
}

interface StudioState {
  artists: Artist[];
  releases: Release[];
  featuredTracks: FeaturedTrack[];
  loading: boolean;
  error: string | null;
}

interface AppState extends PlayerState, StudioState {
  // Player actions
  setCurrentTrack: (track: Track | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  
  // Studio actions
  setArtists: (artists: Artist[]) => void;
  setReleases: (releases: Release[]) => void;
  setFeaturedTracks: (tracks: FeaturedTrack[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Data fetching
  fetchStudioData: () => Promise<void>;
  fetchArtists: () => Promise<void>;
  fetchReleases: () => Promise<void>;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  currentTrack: null,
  isPlaying: false,
  volume: 0.7,
  muted: false,
  progress: 0,
  duration: 0,
  artists: [],
  releases: [],
  featuredTracks: [],
  loading: false,
  error: null,

  // Player actions
  setCurrentTrack: (track) => set({ currentTrack: track }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setVolume: (volume) => set({ volume }),
  setMuted: (muted) => set({ muted }),
  setProgress: (progress) => set({ progress }),
  setDuration: (duration) => set({ duration }),

  // Studio actions
  setArtists: (artists) => set({ artists }),
  setReleases: (releases) => set({ releases }),
  setFeaturedTracks: (tracks) => set({ featuredTracks: tracks }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // Data fetching
  fetchStudioData: async () => {
    try {
      set({ loading: true, error: null });
      const response = await fetch('/api/studio');
      if (!response.ok) throw new Error('Failed to fetch studio data');
      const data = await response.json();
      
      set({
        artists: data.artists || [],
        featuredTracks: data.featuredTracks || [],
        loading: false,
      });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch studio data',
        loading: false 
      });
    }
  },

  fetchArtists: async () => {
    try {
      const response = await fetch('/api/artists');
      if (!response.ok) throw new Error('Failed to fetch artists');
      const data = await response.json();
      set({ artists: data.artists || [] });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch artists'
      });
    }
  },

  fetchReleases: async () => {
    try {
      const response = await fetch('/api/releases');
      if (!response.ok) throw new Error('Failed to fetch releases');
      const data = await response.json();
      set({ releases: data.releases || [] });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch releases'
      });
    }
  },
})); 