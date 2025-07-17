import { SanityImage, SanityPersona } from './sanity';

// Track-related shared types
export interface TrackCardProps {
  id: string;
  title: string;
  artist: string;
  duration: string;
  isSunoAI: boolean;
  genre?: string;
  albumArt?: string;
  logo?: string;
  audioUrl?: string;
  songImage?: string;
  coverArt?: SanityImage;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  isSunoAI: boolean;
  genre?: string;
  albumArt?: string;
  audioUrl?: string;
  songImage?: string;
  coverArt?: SanityImage;
}

export interface TrackWithPersona extends Track {
  persona?: SanityPersona;
}

export interface PlayableTrack {
  id: string;
  title: string;
  artist: string;
  duration: number;
  albumArt?: string;
  isSunoAI: boolean;
  audioUrl?: string;
}

// Duration formatting utilities
export type DurationInput = number | string | null | undefined;

export interface DurationFormatter {
  format: (input: DurationInput) => string;
  parse: (duration: string) => number;
} 