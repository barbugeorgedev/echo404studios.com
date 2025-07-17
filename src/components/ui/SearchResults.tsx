"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FaSearch, FaMusic, FaUser, FaCompactDisc, FaPlay, FaExternalLinkAlt } from "react-icons/fa";
import { useAppStore } from "@/lib/store";
import Image from 'next/image';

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
  logo?: string; // Added logo field
}

interface SearchResultsProps {
  query: string;
  onResultClick?: (result: SearchResult) => void;
}

export default function SearchResults({ query, onResultClick }: SearchResultsProps) {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setCurrentTrack, setIsPlaying } = useAppStore();

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchCatalog = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        if (Array.isArray(data)) {
          setResults(data);
        } else if (data && Array.isArray(data.results)) {
          setResults(data.results);
        } else if (data.error) {
          setError(data.error);
        } else {
          setResults([]);
        }
      } catch {
        setError('Search failed');
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchCatalog, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handlePlayTrack = (track: SearchResult) => {
    if (track.type === 'track' && track.duration) {
      const durationParts = track.duration.split(':');
      const durationSeconds = parseInt(durationParts[0]) * 60 + parseInt(durationParts[1]);
      
      setCurrentTrack({
        id: track.id,
        title: track.title,
        artist: track.subtitle,
        duration: durationSeconds,
        albumArt: track.albumArt || '',
        isSunoAI: track.isSunoAI || false,
      });
      setIsPlaying(true);
    }
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'artist':
        return <FaUser className="text-neonPink" size={20} />;
      case 'track':
        return <FaMusic className="text-electricCyan" size={20} />;
      case 'album':
        return <FaCompactDisc className="text-celestialBlue" size={20} />;
      default:
        return <FaSearch className="text-mutedPurple" size={20} />;
    }
  };

  const getResultColor = (type: string) => {
    switch (type) {
      case 'artist':
        return 'border-neonPink/20 hover:border-neonPink';
      case 'track':
        return 'border-electricCyan/20 hover:border-electricCyan';
      case 'album':
        return 'border-celestialBlue/20 hover:border-celestialBlue';
      default:
        return 'border-mutedPurple/20 hover:border-mutedPurple';
    }
  };

  if (loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-cardBg rounded-card"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center">
        <p className="text-neonPink">Error: {error}</p>
      </div>
    );
  }

  if (!query.trim()) {
    return (
      <div className="p-4 text-center">
        <p className="text-mutedPurple">Start typing to search...</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="p-4 text-center">
        <p className="text-mutedPurple">No results found for &ldquo;{query}&rdquo;</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {results.map((result) => (
        <div
          key={`${result.type}-${result.id}`}
          className={`p-4 rounded-card border ${getResultColor(result.type)} bg-cardBg transition-all duration-200 cursor-pointer group`}
          onClick={() => onResultClick?.(result)}
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              {result.type === 'track' && result.albumArt ? (
                <Image
                  src={result.albumArt}
                  alt={result.title}
                  width={56}
                  height={56}
                  className="rounded"
                />
              ) : (
                getResultIcon(result.type)
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-header font-bold text-warmGray truncate">
                  {result.title}
                </h3>
                {result.isSunoAI && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-neonPink text-white">
                    Suno AI
                  </span>
                )}
                {/* Artist logo for track results */}
                {result.type === 'track' && result.logo && (
                  <Image
                    src={result.logo}
                    alt={result.subtitle + ' logo'}
                    width={28}
                    height={28}
                    className="rounded-full border border-mutedPurple"
                  />
                )}
              </div>
              <p className="text-sm text-mutedPurple truncate">
                {result.subtitle}
              </p>
              <p className="text-sm text-warmGray">
                &ldquo;{result.description}&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-2">
              {result.type === 'track' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayTrack(result);
                  }}
                  className="p-2 rounded-full bg-electricCyan text-darkBg hover:bg-deepPurple transition-colors opacity-0 group-hover:opacity-100"
                  aria-label={`Play ${result.title}`}
                >
                  <FaPlay size={16} />
                </button>
              )}
              {result.type === 'artist' && result.url && (
                <Link
                  href={result.url}
                  className="p-2 rounded-full bg-neonPink text-white hover:bg-electricCyan hover:text-darkBg transition-colors opacity-0 group-hover:opacity-100"
                  aria-label={`View ${result.title}`}
                >
                  <FaExternalLinkAlt size={16} />
                </Link>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
} 