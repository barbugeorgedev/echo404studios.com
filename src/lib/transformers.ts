import { SanitySong, SanityPersona } from '@/types/sanity';
import { Track, TrackCardProps, DurationInput, PlayableTrack } from '@/types/track';
import { formatDuration } from './utils';
import { DEFAULT_DURATION, IMAGE_OPTIMIZATION, GENRES } from './constants';

// Duration formatting utilities
export const durationFormatter = {
  format: (input: DurationInput): string => {
    if (input === null || input === undefined) {
      return DEFAULT_DURATION;
    }
    
    if (typeof input === 'number') {
      return formatDuration(input);
    }
    
    if (typeof input === 'string') {
      if (input.includes(':')) {
        return input;
      }
      
      const durationNum = parseFloat(input);
      if (!isNaN(durationNum)) {
        return formatDuration(durationNum);
      }
    }
    
    return DEFAULT_DURATION;
  },
  
  parse: (duration: string): number => {
    if (duration.includes(':')) {
      const [mins, secs] = duration.split(':').map(Number);
      return (mins * 60) + (secs || 0);
    }
    
    const parsed = parseFloat(duration);
    return isNaN(parsed) ? 0 : parsed;
  }
};

// Transform Sanity song to Track
export const transformSanitySongToTrack = (song: SanitySong, artist?: SanityPersona): Track => {
  const songId = (song.id || song._id || song.title).toString();
  
  return {
    id: songId,
    title: song.title,
    artist: song.persona?.name || artist?.name || '',
    duration: durationFormatter.format(song.duration),
    isSunoAI: true,
    genre: song.genre || '',
    albumArt: song.coverArt?.asset?.url || '',
    audioUrl: song.audioFile?.asset?.url || '',
    songImage: song.coverArt?.asset?.url || '',
    coverArt: song.coverArt,
  };
};

// Transform Sanity song to TrackCardProps
export const transformSanitySongToTrackCardProps = (song: SanitySong, artist?: SanityPersona): TrackCardProps => {
  const track = transformSanitySongToTrack(song, artist);
  
  return {
    ...track,
    logo: artist?.profileImage?.asset?.url || '',
  };
};

// Transform Track to PlayableTrack for store
export const transformTrackToPlayable = (track: Track): PlayableTrack => {
  return {
    id: track.id,
    title: track.title,
    artist: track.artist,
    duration: durationFormatter.parse(track.duration),
    albumArt: track.albumArt || '',
    isSunoAI: track.isSunoAI,
    audioUrl: track.audioUrl,
  };
};

// Get optimized image URL for Sanity images
export const getOptimizedImageUrl = (
  imageUrl?: string, 
  coverArt?: { hotspot?: { x?: number; y?: number } }
): string => {
  if (!imageUrl) return '';
  
  if (imageUrl.includes('cdn.sanity.io')) {
    const params = new URLSearchParams({
      w: IMAGE_OPTIMIZATION.TRACK_CARD.width.toString(),
      h: IMAGE_OPTIMIZATION.TRACK_CARD.height.toString(),
      fit: 'crop',
      crop: 'center',
      auto: 'format',
      q: IMAGE_OPTIMIZATION.TRACK_CARD.quality.toString()
    });
    
    // Add hotspot crop if available
    if (coverArt?.hotspot) {
      const { x, y } = coverArt.hotspot;
      if (x !== undefined && y !== undefined) {
        params.set('crop', 'focalpoint');
        params.set('fp-x', x.toString());
        params.set('fp-y', y.toString());
      }
    }
    
    return `${imageUrl}?${params.toString()}`;
  }
  
  return imageUrl;
};

// Extract unique genres from tracks
export const extractUniqueGenres = (tracks: Track[]): string[] => {
  const genres = tracks
    .map(track => track.genre)
    .filter((genre): genre is string => Boolean(genre));
  
  return [GENRES.ALL, ...Array.from(new Set(genres))];
};

// Filter tracks by genre
export const filterTracksByGenre = (tracks: Track[], selectedGenre: string): Track[] => {
  if (selectedGenre === GENRES.ALL) {
    return tracks;
  }
  
  return tracks.filter(track => track.genre === selectedGenre);
}; 