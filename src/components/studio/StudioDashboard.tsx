import React from "react";
import { FaChartBar, FaUsers, FaMusic, FaCompactDisc } from "react-icons/fa";

export default function StudioDashboard() {
  // Placeholder analytics data
  const metrics = [
    { label: "Total Plays", value: "128,500", icon: FaChartBar, color: "text-electricCyan" },
    { label: "Top Artist", value: "NeonVibe", icon: FaUsers, color: "text-neonPink" },
    { label: "Top Track", value: "Retro Dreams", icon: FaMusic, color: "text-celestialBlue" },
    { label: "Total Releases", value: "42", icon: FaCompactDisc, color: "text-deepPurple" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="bg-cardBg rounded-card shadow p-6 flex flex-col items-center border border-mutedPurple">
          <Icon className={`mb-2 ${color}`} size={32} />
          <div className="text-sm text-warmGray text-center">{label}</div>
          <div className="text-xl font-bold text-white text-center">{value}</div>
        </div>
      ))}
    </div>
  );
}