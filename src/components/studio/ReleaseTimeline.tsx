import React from "react";
import { FaCalendarAlt, FaMusic, FaCheckCircle, FaClock } from "react-icons/fa";

export interface ReleaseItem {
  id: string;
  title: string;
  artist: string;
  date: string;
  status: "published" | "pending" | "draft";
}

interface ReleaseTimelineProps {
  releases: ReleaseItem[];
}

export default function ReleaseTimeline({ releases }: ReleaseTimelineProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "published":
        return <FaCheckCircle className="text-electricCyan" size={20} />;
      case "pending":
        return <FaClock className="text-neonPink" size={20} />;
      default:
        return <FaClock className="text-mutedPurple" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "border-electricCyan";
      case "pending":
        return "border-neonPink";
      default:
        return "border-mutedPurple";
    }
  };

  return (
    <div className="space-y-4 p-6">
      <h2 className="text-2xl font-header font-bold text-warmGray mb-6">Release Timeline</h2>
      <div className="relative">
        {releases.map((release) => (
          <div key={release.id} className="flex items-start gap-4 mb-6">
            <div className={`w-4 h-4 rounded-full border-2 ${getStatusColor(release.status)} bg-cardBg relative z-10`}>
              {getStatusIcon(release.status)}
            </div>
            <div className="flex-1 bg-cardBg rounded-card p-4 border border-mutedPurple">
              <div className="flex items-center gap-2 mb-2">
                <FaCalendarAlt className="text-celestialBlue" size={16} />
                <span className="text-sm text-mutedPurple">{release.date}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <FaMusic className="text-deepPurple" size={16} />
                <span className="font-header font-bold text-warmGray">{release.title}</span>
              </div>
              <div className="text-sm text-mutedPurple">{release.artist}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 