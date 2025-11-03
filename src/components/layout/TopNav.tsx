"use client";
import { useState, useRef, useEffect } from "react";
import { FaSearch, FaUser, FaPlay, FaStepForward, FaStepBackward, FaPause, FaRandom, FaRedo, FaTimes, FaBars } from "react-icons/fa";
import SearchResults from "@/components/ui/SearchResults";
import { useAppStore } from "@/lib/store";

export default function TopNav() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const { isPlaying, setIsPlaying, playNext, playPrevious, shuffle, setShuffle, repeat, setRepeat, currentTrack, playlist, setCurrentTrack, isSidebarCollapsed, setIsSidebarCollapsed } = useAppStore();
  
  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowSearchResults(e.target.value.length > 0);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setShowSearchResults(false);
  };

  const handlePlayPause = () => {
    if (!currentTrack && playlist.length > 0) {
      // No track selected, start the first track
      setCurrentTrack(playlist[0]);
      setIsPlaying(true);
    } else {
      // Toggle play/pause
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <header className="sticky top-0 z-20 h-16 bg-darkBg/90 border-b border-mutedPurple flex items-center px-6 shadow-sm backdrop-blur">
      <button
        onClick={handleToggleSidebar}
        className="p-2 rounded-full hover:bg-mutedPurple transition-colors mr-4"
        aria-label="Toggle sidebar"
      >
        <FaBars size={20} className="text-celestialBlue" />
      </button>
      
      <div className="flex items-center gap-2 flex-1 justify-center" ref={searchRef}>
        <div className="flex-1 relative max-w-lg">
          <input
            type="text"
            placeholder="Search music, artists, albums..."
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setShowSearchResults(searchQuery.length > 0)}
            className="w-full bg-cardBg border border-mutedPurple rounded-lg px-4 py-2 pr-10 text-warmGray placeholder:text-warmGray/60 focus:outline-none focus:border-electricCyan transition-colors"
          />
          <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-celestialBlue pointer-events-none" size={18} />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-10 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-mutedPurple transition-colors"
              aria-label="Clear search"
            >
              <FaTimes size={14} className="text-mutedPurple" />
            </button>
          )}
          
          {/* Search Results Dropdown */}
          {showSearchResults && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-cardBg border border-mutedPurple rounded-card shadow-lg z-50">
              <SearchResults 
                query={searchQuery}
                onResultClick={() => setShowSearchResults(false)}
              />
            </div>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-cardBg px-3 py-1 rounded-full shadow-inner">
          <FaStepBackward 
            className="hover:text-electricCyan transition-colors cursor-pointer" 
            size={20}
            onClick={playPrevious}
          />
          {isPlaying ? (
            <FaPause 
              className="hover:text-electricCyan transition-colors cursor-pointer" 
              size={24}
              onClick={handlePlayPause}
            />
          ) : (
            <FaPlay 
              className="hover:text-electricCyan transition-colors cursor-pointer" 
              size={24}
              onClick={handlePlayPause}
            />
          )}
          <FaStepForward 
            className="hover:text-electricCyan transition-colors cursor-pointer" 
            size={20}
            onClick={playNext}
          />
          <FaRandom 
            className={`ml-2 transition-colors cursor-pointer ${shuffle ? 'text-neonPink' : 'text-warmGray/60 hover:text-neonPink'}`} 
            size={18}
            onClick={() => setShuffle(!shuffle)}
          />
          <button
            onClick={() => {
              if (repeat === 'off') setRepeat('all');
              else if (repeat === 'all') setRepeat('one');
              else setRepeat('off');
            }}
            className="relative transition-colors cursor-pointer hover:text-celestialBlue"
            aria-label={`Repeat: ${repeat}`}
            title={`Repeat: ${repeat === 'off' ? 'Off' : repeat === 'all' ? 'All' : 'One'}`}
          >
            <FaRedo 
              className={`transition-colors ${repeat === 'off' ? 'text-warmGray/60' : 'text-celestialBlue'}`} 
              size={18}
            />
            {repeat === 'one' && (
              <span className="absolute -top-1 -right-1 text-[8px] font-bold text-celestialBlue">1</span>
            )}
          </button>
        </div>
        <div className="w-10 h-10 rounded-full bg-mutedPurple flex items-center justify-center text-white font-bold text-lg cursor-pointer">
          <FaUser size={22} />
        </div>
      </div>
    </header>
  );
} 