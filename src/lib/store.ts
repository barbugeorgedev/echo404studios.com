import { create } from 'zustand';

interface Track {
  id: string;
  title: string;
  artist: string;
  duration: number;
  albumArt?: string;
  audioUrl?: string;
}

interface Artist {
  id: string;
  name: string;
  style: string;
  description: string;
  primaryColor: string;
  genre: string;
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
}

interface FeaturedTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
  description: string;
  plays: number;
}

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  muted: boolean;
  progress: number;
  duration: number;
  shuffle: boolean;
  repeat: 'off' | 'all' | 'one';
  isPlaylistDrawerOpen: boolean;
  isSidebarCollapsed: boolean;
}

interface StudioState {
  artists: Artist[];
  releases: Release[];
  featuredTracks: FeaturedTrack[];
  loading: boolean;
  error: string | null;
}

interface AppState extends PlayerState, StudioState {
  // Playlist
  playlist: Track[];
  currentPlaylistIndex: number;
  playlistTitle: string | null;
  
  // Player actions
  setCurrentTrack: (track: Track | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  setShuffle: (shuffle: boolean) => void;
  setRepeat: (repeat: 'off' | 'all' | 'one') => void;
  setIsPlaylistDrawerOpen: (open: boolean) => void;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
  
  // Playlist actions
  setPlaylist: (tracks: Track[], title?: string | null) => void;
  playNext: () => void;
  playPrevious: () => void;
  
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

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  currentTrack: null,
  isPlaying: false,
  volume: 0.7,
  muted: false,
  progress: 0,
  duration: 0,
  shuffle: false,
  repeat: 'off',
  isPlaylistDrawerOpen: false,
  isSidebarCollapsed: false,
  artists: [],
  releases: [],
  featuredTracks: [],
  loading: false,
  error: null,
  playlist: [],
  currentPlaylistIndex: -1,
  playlistTitle: null,

  // Player actions
  setCurrentTrack: (track) => {
    const state = get();
    let index = -1;
    if (track) {
      index = state.playlist.findIndex(t => t.id === track.id);
      // If track not in playlist, create a new playlist with just this track
      if (index === -1) {
        set({ 
          currentTrack: track, 
          currentPlaylistIndex: 0, 
          playlist: [track],
          playlistTitle: null 
        });
        return;
      }
    }
    set({ currentTrack: track, currentPlaylistIndex: index });
  },
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setVolume: (volume) => set({ volume }),
  setMuted: (muted) => set({ muted }),
  setProgress: (progress) => set({ progress }),
  setDuration: (duration) => set({ duration }),
  setShuffle: (shuffle) => set({ shuffle }),
  setRepeat: (repeat) => set({ repeat }),
  setIsPlaylistDrawerOpen: (open) => set({ isPlaylistDrawerOpen: open }),
  setIsSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
  
  // Playlist actions
  setPlaylist: (tracks, title) => set({ playlist: tracks, playlistTitle: title || null }),
  playNext: () => {
    const state = get();
    const { playlist, currentPlaylistIndex, shuffle, isPlaying } = state;
    if (playlist.length === 0) return;
    
    let nextIndex: number;
    if (shuffle) {
      // Ensure we don't pick the same track if there are other tracks available
      if (playlist.length > 1) {
        do {
          nextIndex = Math.floor(Math.random() * playlist.length);
        } while (nextIndex === currentPlaylistIndex && playlist.length > 1);
      } else {
        nextIndex = 0;
      }
    } else {
      nextIndex = currentPlaylistIndex < playlist.length - 1 ? currentPlaylistIndex + 1 : 0;
    }
    const nextTrack = playlist[nextIndex];
    
    // If currently playing, pause first before switching
    if (isPlaying) {
      set({ isPlaying: false });
      // Wait a tick for pause to process, then switch tracks
      requestAnimationFrame(() => {
        set({ currentTrack: nextTrack, currentPlaylistIndex: nextIndex, isPlaying: true });
      });
    } else {
      set({ currentTrack: nextTrack, currentPlaylistIndex: nextIndex, isPlaying: true });
    }
  },
  playPrevious: () => {
    const state = get();
    const { playlist, currentPlaylistIndex, shuffle, isPlaying } = state;
    if (playlist.length === 0) return;
    
    let prevIndex: number;
    if (shuffle) {
      // Ensure we don't pick the same track if there are other tracks available
      if (playlist.length > 1) {
        do {
          prevIndex = Math.floor(Math.random() * playlist.length);
        } while (prevIndex === currentPlaylistIndex && playlist.length > 1);
      } else {
        prevIndex = 0;
      }
    } else {
      prevIndex = currentPlaylistIndex > 0 ? currentPlaylistIndex - 1 : playlist.length - 1;
    }
    const prevTrack = playlist[prevIndex];
    
    // If currently playing, pause first before switching
    if (isPlaying) {
      set({ isPlaying: false });
      // Wait a tick for pause to process, then switch tracks
      requestAnimationFrame(() => {
        set({ currentTrack: prevTrack, currentPlaylistIndex: prevIndex, isPlaying: true });
      });
    } else {
      set({ currentTrack: prevTrack, currentPlaylistIndex: prevIndex, isPlaying: true });
    }
  },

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