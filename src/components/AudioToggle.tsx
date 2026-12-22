import { Volume2, VolumeX } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AudioToggleProps {
  isMuted: boolean;
  onToggle: () => void;
}

export function AudioToggle({ isMuted, onToggle }: AudioToggleProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onToggle}
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
      className={`fixed right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-cloud text-navy shadow-md ring-1 ring-navy/10 ${
        prefersReducedMotion
          ? ''
          : 'transition-transform hover:scale-105 active:scale-95'
      }`}
      aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      aria-pressed={isMuted}
    >
      {isMuted ? (
        <VolumeX className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Volume2 className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
