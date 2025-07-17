import React from "react";

interface StyleFilterProps {
  styles: string[];
  selected: string;
  onSelect: (style: string) => void;
}

export default function StyleFilter({ styles, selected, onSelect }: StyleFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto py-2">
      {styles.map((style) => (
        <button
          key={style}
          className={`px-4 py-1 rounded-button font-semibold border transition-colors whitespace-nowrap ${
            selected === style
              ? "bg-electricCyan text-darkBg border-electricCyan"
              : "bg-cardBg text-warmGray border-mutedPurple hover:bg-deepPurple hover:text-white"
          }`}
          onClick={() => onSelect(style)}
        >
          {style}
        </button>
      ))}
    </div>
  );
} 