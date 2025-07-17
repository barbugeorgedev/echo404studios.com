import { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '@/lib/store';

interface UseStudioDataOptions {
  autoFetch?: boolean;
  cacheTime?: number;
  retryCount?: number;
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
  tracks?: Track[];
}

interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  isSunoAI: boolean;
  albumArt?: string;
}

interface SearchResult {
  type: 'artist' | 'track' | 'album';
  id: string;
  title: string;
  subtitle: string;
  description: string;
  url?: string;
  primaryColor?: string;
  genre?: string;
  duration?: string;
  isSunoAI?: boolean;
  albumArt?: string;
  cover?: string;
  year?: number;
  trackCount?: number;
}

interface SyncStatus {
  lastSync: string;
  status: string;
  progress: number;
  newTracks: number;
  updatedTracks: number;
  errors: number;
  nextSync: string;
}

export function useStudioData(options: UseStudioDataOptions = {}) {
  const {
    autoFetch = true,
    cacheTime = 5 * 60 * 1000, // 5 minutes
    retryCount = 3,
  } = options;

  const {
    artists,
    releases,
    featuredTracks,
    loading,
    error,
    fetchStudioData,
    fetchArtists,
    fetchReleases,
    setLoading,
    setError,
  } = useAppStore();

  const [lastFetch, setLastFetch] = useState<number>(0);
  const [retryAttempts, setRetryAttempts] = useState<number>(0);

  const fetchData = useCallback(async () => {
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      await Promise.all([
        fetchStudioData(),
        fetchArtists(),
        fetchReleases(),
      ]);

      setLastFetch(Date.now());
      setRetryAttempts(0);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch studio data';
      setError(errorMessage);

      // Retry logic
      if (retryAttempts < retryCount) {
        setRetryAttempts(prev => prev + 1);
        setTimeout(() => {
          fetchData();
        }, 1000 * (retryAttempts + 1)); // Exponential backoff
      }
    } finally {
      setLoading(false);
    }
  }, [loading, fetchStudioData, fetchArtists, fetchReleases, setLoading, setError, retryAttempts, retryCount]);

  const shouldRefetch = useCallback(() => {
    return Date.now() - lastFetch > cacheTime;
  }, [lastFetch, cacheTime]);

  useEffect(() => {
    if (autoFetch && (shouldRefetch() || artists.length === 0)) {
      fetchData();
    }
  }, [autoFetch, fetchData, artists.length, shouldRefetch]);

  const refetch = useCallback(() => {
    setLastFetch(0); // Force refetch
    fetchData();
  }, [fetchData]);

  return {
    artists,
    releases,
    featuredTracks,
    loading,
    error,
    refetch,
    retryAttempts,
    lastFetch,
  };
}

export function useArtistData(artistId?: string) {
  const [artist, setArtist] = useState<Artist | null>(null);
  const [artistTracks, setArtistTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchArtistData = useCallback(async () => {
    if (!artistId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/artists/${artistId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch artist data');
      }

      const data = await response.json();
      setArtist(data);
      setArtistTracks(data.tracks || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch artist data';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [artistId]);

  useEffect(() => {
    if (artistId) {
      fetchArtistData();
    }
  }, [artistId, fetchArtistData]);

  return {
    artist,
    artistTracks,
    loading,
    error,
    refetch: fetchArtistData,
  };
}

export function useSearchData(query: string, type: string = 'all') {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchData = useCallback(async () => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}&type=${type}`);
      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      setResults(data.results || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Search failed';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [query, type]);

  useEffect(() => {
    const debounceTimer = setTimeout(searchData, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchData]);

  return {
    results,
    loading,
    error,
  };
}

export function useSyncStatus() {
  const [syncStatus, setSyncStatus] = useState<SyncStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSyncStatus = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/sync');
      if (!response.ok) {
        throw new Error('Failed to fetch sync status');
      }

      const data = await response.json();
      setSyncStatus(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch sync status';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const triggerSync = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/sync', {
        method: 'POST',
      });
      
      if (!response.ok) {
        throw new Error('Failed to trigger sync');
      }

      const data = await response.json();
      setSyncStatus(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to trigger sync';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSyncStatus();
  }, [fetchSyncStatus]);

  return {
    syncStatus,
    loading,
    error,
    refetch: fetchSyncStatus,
    triggerSync,
  };
} 