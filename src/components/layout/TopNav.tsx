"use client";
import { useState, useRef, useEffect } from "react";
import { FaSearch, FaUser, FaPlay, FaStepForward, FaStepBackward, FaPause, FaRandom, FaRedo, FaTimes } from "react-icons/fa";
import SearchResults from "@/components/ui/SearchResults";

export default function TopNav() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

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

  return (
    <header className="sticky top-0 z-20 h-16 bg-darkBg/90 border-b border-mutedPurple flex items-center px-6 justify-between shadow-sm backdrop-blur">
      <div className="flex items-center gap-4 w-1/2 relative" ref={searchRef}>
        <FaSearch className="text-celestialBlue" size={22} />
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search music, artists, albums..."
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setShowSearchResults(searchQuery.length > 0)}
            className="w-full bg-cardBg border border-mutedPurple rounded-lg px-4 py-2 text-warmGray placeholder:text-warmGray/60 focus:outline-none focus:border-electricCyan transition-colors"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-mutedPurple transition-colors"
              aria-label="Clear search"
            >
              <FaTimes size={16} className="text-mutedPurple" />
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
          <FaStepBackward className="hover:text-electricCyan transition-colors cursor-pointer" size={20} />
          <FaPlay className="hover:text-electricCyan transition-colors cursor-pointer" size={24} />
          <FaPause className="hover:text-electricCyan transition-colors cursor-pointer" size={24} />
          <FaStepForward className="hover:text-electricCyan transition-colors cursor-pointer" size={20} />
          <FaRandom className="ml-2 hover:text-neonPink transition-colors cursor-pointer" size={18} />
          <FaRedo className="hover:text-celestialBlue transition-colors cursor-pointer" size={18} />
        </div>
        <div className="w-10 h-10 rounded-full bg-mutedPurple flex items-center justify-center text-white font-bold text-lg cursor-pointer">
          <FaUser size={22} />
        </div>
      </div>
    </header>
  );
} 