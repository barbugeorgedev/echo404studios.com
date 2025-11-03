"use client";
import { FaTimes, FaPlay, FaPause, FaMusic, FaDownload } from "react-icons/fa";
import { useAppStore } from "@/lib/store";
import Image from "next/image";

interface PlaylistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PlaylistDrawer({ isOpen, onClose }: PlaylistDrawerProps) {
  const { playlist, playlistTitle, currentTrack, isPlaying, setCurrentTrack, setIsPlaying } = useAppStore();

  const handleTrackClick = (track: typeof playlist[0]) => {
    if (currentTrack?.id === track.id && isPlaying) {
      // If clicking the currently playing track, pause it
      setIsPlaying(false);
    } else {
      // If a different track is playing, pause first before switching
      if (isPlaying && currentTrack && currentTrack.id !== track.id) {
        setIsPlaying(false);
        // Wait a tick for pause to process, then switch tracks
        requestAnimationFrame(() => {
          setCurrentTrack(track);
          setIsPlaying(true);
        });
      } else {
        // No track playing or same track, proceed normally
        setCurrentTrack(track);
        setIsPlaying(true);
      }
    }
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownload = async (track: typeof playlist[0], e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the play action
    
    if (!track.audioUrl) return;
    
    try {
      // Fetch the audio file as a blob to avoid CORS issues
      const response = await fetch(track.audioUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `${track.artist} - ${track.title}.mp3`;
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
    <div className={`fixed inset-0 z-40 pointer-events-none transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0'}`}>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
          onClick={onClose}
        />
      )}
      
      {/* Drawer */}
      <div className={`fixed left-0 top-0 bottom-0 w-96 bg-cardBg border-r border-mutedPurple shadow-2xl pointer-events-auto flex flex-col overflow-hidden transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-mutedPurple">
          <div className="flex items-center gap-3">
            <FaMusic className="text-electricCyan" size={24} />
            <h2 className="text-2xl font-header font-bold text-white truncate">
              {playlistTitle || 'All Songs'}
            </h2>
            <span className="text-sm text-mutedPurple flex-shrink-0">
              ({playlist.length} tracks)
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface transition-colors"
            aria-label="Close playlist"
          >
            <FaTimes className="text-warmGray hover:text-electricCyan transition-colors" size={20} />
          </button>
        </div>

        {/* Playlist Content */}
        <div className="flex-1 overflow-y-auto">
          {playlist.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <FaMusic className="text-mutedPurple mb-4" size={48} />
              <p className="text-mutedPurple text-lg">No tracks in playlist</p>
            </div>
          ) : (
            <div className="divide-y divide-mutedPurple/30">
              {playlist.map((track, index) => {
                const isCurrent = currentTrack?.id === track.id;

                return (
                  <div
                    key={track.id}
                    onClick={() => handleTrackClick(track)}
                    className={`
                      group relative flex items-center gap-4 p-4 transition-colors cursor-pointer
                      ${isCurrent ? 'bg-electricCyan/10 hover:bg-electricCyan/15' : 'hover:bg-surface'}
                    `}
                  >
                    {/* Track Number */}
                    <div className="w-8 flex-shrink-0 text-center">
                      {isCurrent && isPlaying ? (
                        <div className="flex justify-center">
                          <div className="flex gap-1">
                            <div className="w-1 h-4 bg-electricCyan rounded-full animate-pulse" style={{ animationDelay: '0s' }} />
                            <div className="w-1 h-4 bg-electricCyan rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                            <div className="w-1 h-4 bg-electricCyan rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                          </div>
                        </div>
                      ) : isCurrent ? (
                        <FaPause className="text-electricCyan mx-auto" size={16} />
                      ) : (
                        <span className="text-mutedPurple text-sm group-hover:hidden">{index + 1}</span>
                      )}
                      {!isCurrent && (
                        <div className="hidden group-hover:flex justify-center">
                          <FaPlay className="text-electricCyan" size={12} />
                        </div>
                      )}
                    </div>

                    {/* Album Art */}
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-cardBg">
                      {track.albumArt ? (
                        <Image 
                          src={track.albumArt} 
                          alt={`${track.title} cover`} 
                          width={48} 
                          height={48} 
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full bg-cardBg flex items-center justify-center text-xl">
                          🎵
                        </div>
                      )}
                    </div>

                    {/* Track Info */}
                    <div className="flex-1 min-w-0">
                      <div className={`truncate font-semibold ${isCurrent ? 'text-electricCyan' : 'text-white'}`}>
                        {track.title}
                      </div>
                      <div className="truncate text-sm text-mutedPurple">
                        {track.artist}
                      </div>
                    </div>

                    {/* Duration and Download */}
                    <div className="flex items-center gap-3">
                      {track.duration > 0 && (
                        <div className="text-sm text-mutedPurple flex-shrink-0">
                          {formatTime(track.duration)}
                        </div>
                      )}
                      {/* Download button - hidden until login is implemented */}
                      {false && track.audioUrl && (
                        <button
                          onClick={(e) => handleDownload(track, e)}
                          className="p-1.5 rounded-full bg-electricCyan/20 text-electricCyan hover:bg-electricCyan hover:text-darkBg transition-colors opacity-0 group-hover:opacity-100"
                          aria-label={`Download ${track.title}`}
                          title={`Download ${track.title}`}
                        >
                          <FaDownload size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

