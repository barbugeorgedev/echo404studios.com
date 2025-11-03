// App constants
export const APP_NAME = 'Echo404 Studios';
export const APP_URL = 'https:// echo404studios.com';

// Default values
export const DEFAULT_LIMIT = 100;
export const DEFAULT_DURATION = '0:00';

// Image optimization
export const IMAGE_OPTIMIZATION = {
  TRACK_CARD: {
    width: 112,
    height: 112,
    quality: 80,
  },
  ARTIST_AVATAR: {
    width: 96,
    height: 96,
    quality: 80,
  },
} as const;

// SEO defaults
export const SEO_DEFAULTS = {
  TWITTER_CARD: 'summary_large_image',
  OG_TYPE: 'website',
} as const;

// Error messages
export const ERROR_MESSAGES = {
  LOADING_TRACKS: 'Failed to load tracks.',
  LOADING_ARTIST: 'Failed to load artist.',
  LOADING_HOME: 'Failed to load homepage content.',
  NO_TRACKS: 'No tracks found.',
  NO_TRACKS_GENRE: 'No tracks found in this genre.',
  NO_TRACKS_ARTIST: 'No tracks found for this artist.',
} as const;

// Loading messages
export const LOADING_MESSAGES = {
  TRACKS: 'Loading tracks...',
  ARTIST: 'Loading artist...',
} as const;

// Genres
export const GENRES = {
  ALL: 'All',
} as const; 