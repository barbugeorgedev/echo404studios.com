export interface StudioArtist {
  id: string;
  name: string;
  style: string; // e.g., "Electronic Ambient", "Hip-Hop Beats", "Synthwave"
  description: string;
  primaryColor: string; // Individual branding color
  genre: string;
  youtubeChannelId?: string;
  avatar?: string;
  totalTracks?: number;
  totalAlbums?: number;
  latestRelease?: string;
} 