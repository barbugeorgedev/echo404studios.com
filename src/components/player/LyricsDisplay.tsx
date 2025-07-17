import React from "react";

export interface LyricLine {
  id: string;
  text: string;
  timestamp: number;
}

interface LyricsDisplayProps {
  lyrics: LyricLine[];
  currentTime: number;
  onSeek?: (timestamp: number) => void;
}

export default function LyricsDisplay({ lyrics, currentTime, onSeek }: LyricsDisplayProps) {
  const currentLineIndex = lyrics.findIndex(
    (line, index) => 
      currentTime >= line.timestamp && 
      (index === lyrics.length - 1 || currentTime < lyrics[index + 1].timestamp)
  );

  return (
    <div className="w-full h-64 bg-cardBg rounded-card p-4 border border-mutedPurple overflow-y-auto">
      <h3 className="text-lg font-header font-bold text-warmGray mb-4">Lyrics</h3>
      <div className="space-y-2">
        {lyrics.map((line, index) => (
          <div
            key={line.id}
            className={`p-2 rounded cursor-pointer transition-colors ${
              index === currentLineIndex
                ? "bg-electricCyan/20 text-electricCyan font-bold"
                : "text-mutedPurple hover:text-warmGray"
            }`}
            onClick={() => onSeek?.(line.timestamp)}
          >
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
} 