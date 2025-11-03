// Sanity CMS shared types
import type { PortableTextBlock } from '@portabletext/types';

export interface SanityAsset {
  asset?: {
    url?: string;
  };
}

export interface SanityImage extends SanityAsset {
  hotspot?: {
    x?: number;
    y?: number;
  };
}

export interface SanitySlug {
  current?: string;
}

export interface SanityPersona {
  _id?: string;
  name?: string;
  slug?: SanitySlug;
  bio?: string | PortableTextBlock[];
  voiceCharacteristics?: string[];
  primaryGenre?: string;
  profileImage?: SanityImage;
  bannerImage?: SanityImage;
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    spotify?: string;
    youtube?: string;
    youtubeMusic?: string;
  };
}

export interface SanitySong {
  _id?: string;
  id?: string;
  title: string;
  slug?: SanitySlug;
  sunoId?: string;
  audioFile?: SanityAsset;
  coverArt?: SanityImage;
  duration?: number | string;
  genre?: string;
  mood?: string[];
  persona?: SanityPersona;
  syncStatus?: string;
  lyrics?: string;
  tags?: string[];
  isPublic?: boolean;
  isFeatured?: boolean;
  releaseDate?: string;
  bpm?: number;
  key?: string;
}

export interface SanityAlbum {
  _id?: string;
  title: string;
  slug?: SanitySlug;
  artist?: SanityPersona;
  releaseDate?: string;
  coverArt?: SanityImage;
  genre?: string;
  label?: string;
  spotifyUrl?: string;
  youtubeMusicUrl?: string;
  description?: string;
  songs?: Array<{ _id?: string; title?: string; audioFile?: SanityAsset; duration?: number | string; slug?: SanitySlug }>;
  totalTracks?: number;
  isPublic?: boolean;
} 