"use client";
import TracksPageLayout from "@/components/layout/TracksPageLayout";
import { useTracks } from "@/hooks/useTracks";
import { DEFAULT_LIMIT, ERROR_MESSAGES } from "@/lib/constants";

export default function CatalogPage() {
  const {
    filteredTrackCards,
    genres,
    loading,
    error,
    selectedGenre,
    setSelectedGenre,
  } = useTracks({ limit: DEFAULT_LIMIT });

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <TracksPageLayout
        title="Music Catalog"
        tracks={filteredTrackCards}
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        loading={loading}
        error={error}
        emptyMessage={ERROR_MESSAGES.NO_TRACKS_GENRE}
      />
    </main>
  );
} 