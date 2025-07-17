import React from "react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "electricCyan" | "neonPink" | "celestialBlue" | "deepPurple";
  className?: string;
}

export default function LoadingSpinner({ 
  size = "md", 
  color = "electricCyan",
  className = "" 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8", 
    lg: "w-12 h-12",
  };

  const colorClasses = {
    electricCyan: "text-electricCyan",
    neonPink: "text-neonPink",
    celestialBlue: "text-celestialBlue",
    deepPurple: "text-deepPurple",
  };

  return (
    <div 
      className={`animate-spin rounded-full border-2 border-mutedPurple border-t-current ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
} 