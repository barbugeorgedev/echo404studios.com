import { useEffect, useState } from 'react';
import { getAudioDuration, formatDuration } from '@/lib/utils';

interface AudioDurationCalculatorProps {
  audioUrl?: string;
  fallbackDuration?: string | number;
  onDurationCalculated?: (duration: string) => void;
  className?: string;
}

export default function AudioDurationCalculator({ 
  audioUrl, 
  fallbackDuration = '0:00',
  onDurationCalculated,
  className = ''
}: AudioDurationCalculatorProps) {
  const [calculatedDuration, setCalculatedDuration] = useState<string>('');

  useEffect(() => {
    const calculateDuration = async () => {
      if (!audioUrl) {
        const fallback = typeof fallbackDuration === 'number' 
          ? formatDuration(fallbackDuration) 
          : fallbackDuration;
        setCalculatedDuration(fallback);
        onDurationCalculated?.(fallback);
        return;
      }

      try {
        console.log('Calculating duration for audio URL:', audioUrl);
        const durationSeconds = await getAudioDuration(audioUrl);
        
        if (durationSeconds > 0) {
          const formattedDuration = formatDuration(durationSeconds);
          console.log('Calculated duration:', formattedDuration);
          setCalculatedDuration(formattedDuration);
          onDurationCalculated?.(formattedDuration);
        } else {
          console.log('Duration calculation returned 0, using fallback');
          setCalculatedDuration('0:00');
          onDurationCalculated?.('0:00');
        }
      } catch (error) {
        console.error('Failed to calculate duration:', error);
        const fallback = typeof fallbackDuration === 'number' 
          ? formatDuration(fallbackDuration) 
          : fallbackDuration;
        setCalculatedDuration(fallback);
        onDurationCalculated?.(fallback);
      }
    };

    calculateDuration();
  }, [audioUrl, fallbackDuration, onDurationCalculated]);

  // This component doesn't render anything visible
  // It just calculates the duration and calls the callback
  return null;
}

// Hook version for easier use in components
export function useAudioDuration(audioUrl?: string, fallbackDuration?: string | number) {
  const [duration, setDuration] = useState<string>('');

  useEffect(() => {
    const calculateDuration = async () => {
      if (!audioUrl) {
        const fallback = typeof fallbackDuration === 'number' 
          ? formatDuration(fallbackDuration) 
          : fallbackDuration || '0:00';
        setDuration(fallback);
        return;
      }

      try {
        console.log('Calculating duration for audio URL:', audioUrl);
        const durationSeconds = await getAudioDuration(audioUrl);
        
        if (durationSeconds > 0) {
          const formattedDuration = formatDuration(durationSeconds);
          console.log('Calculated duration:', formattedDuration);
          setDuration(formattedDuration);
        } else {
          console.log('Duration calculation returned 0, using fallback');
          setDuration('0:00');
        }
      } catch (error) {
        console.error('Failed to calculate duration:', error);
        const fallback = typeof fallbackDuration === 'number' 
          ? formatDuration(fallbackDuration) 
          : fallbackDuration || '0:00';
        setDuration(fallback);
      }
    };

    calculateDuration();
  }, [audioUrl, fallbackDuration]);

  return duration;
} 