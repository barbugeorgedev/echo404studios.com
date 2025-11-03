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
  onDurationCalculated
}: AudioDurationCalculatorProps) {
  const [, setCalculatedDuration] = useState<string>('');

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
        const durationSeconds = await getAudioDuration(audioUrl);
        
        if (durationSeconds > 0) {
          const formattedDuration = formatDuration(durationSeconds);
          setCalculatedDuration(formattedDuration);
          onDurationCalculated?.(formattedDuration);
        } else {
          setCalculatedDuration('0:00');
          onDurationCalculated?.('0:00');
        }
      } catch {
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
        const durationSeconds = await getAudioDuration(audioUrl);
        
        if (durationSeconds > 0) {
          const formattedDuration = formatDuration(durationSeconds);
          setDuration(formattedDuration);
        } else {
          setDuration('0:00');
        }
      } catch {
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