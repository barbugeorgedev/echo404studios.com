import React from "react";
import { FaUpload, FaCheckCircle, FaClock, FaExclamationCircle, FaExternalLinkAlt } from "react-icons/fa";

export interface PublishingTrack {
  id: string;
  title: string;
  artist: string;
  status: "uploading" | "processing" | "published" | "failed";
  progress: number;
  youtubeUrl?: string;
}

interface PublishingStatusProps {
  tracks: PublishingTrack[];
}

export default function PublishingStatus({ tracks }: PublishingStatusProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "published":
        return <FaCheckCircle className="text-electricCyan" size={20} />;
      case "processing":
        return <FaClock className="text-neonPink" size={20} />;
      case "uploading":
        return <FaUpload className="text-celestialBlue" size={20} />;
      default:
        return <FaExclamationCircle className="text-mutedPurple" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "text-electricCyan";
      case "processing":
        return "text-neonPink";
      case "uploading":
        return "text-celestialBlue";
      default:
        return "text-mutedPurple";
    }
  };

  return (
    <div className="space-y-4 p-6">
      <h2 className="text-2xl font-header font-bold text-warmGray mb-6">Publishing Status</h2>
      <div className="space-y-4">
        {tracks.map((track) => (
          <div key={track.id} className="bg-cardBg rounded-card p-4 border border-mutedPurple">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                {getStatusIcon(track.status)}
                <div>
                  <div className="font-header font-bold text-warmGray">{track.title}</div>
                  <div className="text-sm text-mutedPurple">{track.artist}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-semibold ${getStatusColor(track.status)} capitalize`}>
                  {track.status}
                </span>
                {track.youtubeUrl && (
                  <a
                    href={track.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-full hover:bg-electricCyan/10 transition-colors"
                  >
                    <FaExternalLinkAlt className="text-electricCyan" size={16} />
                  </a>
                )}
              </div>
            </div>
            {track.status !== "published" && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-mutedPurple">
                  <span>Progress</span>
                  <span>{track.progress}%</span>
                </div>
                <div className="w-full bg-cardBg rounded-full h-2">
                  <div
                    className="h-full bg-electricCyan rounded-full transition-all duration-300"
                    style={{ width: `${track.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
} 