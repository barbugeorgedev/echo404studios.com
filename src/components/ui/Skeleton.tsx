import React from "react";

interface SkeletonProps {
  variant?: "text" | "card" | "image" | "avatar";
  className?: string;
  lines?: number;
}

export default function Skeleton({ 
  variant = "card", 
  className = "",
  lines = 1 
}: SkeletonProps) {
  const baseClasses = "animate-pulse bg-mutedPurple/20 rounded";

  const variants = {
    text: "h-4 w-full",
    card: "h-48 w-full",
    image: "h-32 w-32 rounded-lg",
    avatar: "h-12 w-12 rounded-full",
  };

  if (variant === "text" && lines > 1) {
    return (
      <div className={`space-y-2 ${className}`}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={`${baseClasses} ${variants.text} ${
              i === lines - 1 ? "w-3/4" : "w-full"
            }`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`} />
  );
} 