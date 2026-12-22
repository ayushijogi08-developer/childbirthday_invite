import { useCallback, useEffect, useRef, useState } from 'react';

const MUTE_STORAGE_KEY = 'invite-muted';

function readStoredMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export interface AudioControls {
  isPlaying: boolean;
  isMuted: boolean;
  isReady: boolean;
  toggle: () => void;
  play: () => Promise<void>;
  pause: () => void;
  unlock: () => void;
  playWithFade: (targetVolume: number, durationMs: number) => Promise<void>;
}

export function useAudio(src: string): AudioControls {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const wasPlayingBeforeHideRef = useRef<boolean>(false);
  const hasStartedRef = useRef<boolean>(false);

  const [isMuted, setIsMuted] = useState<boolean>(readStoredMuted);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);

  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0.5;
    audio.muted = isMutedRef.current;

    const handleCanPlay = () => setIsReady(true);
    const handleEnded = () => setIsPlaying(false);
    const handleError = () => setIsReady(false);

    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    audioRef.current = audio;

    const handleVisibilityChange = () => {
      const current = audioRef.current;
      if (!current) return;

      if (document.hidden) {
        if (!current.paused) {
          wasPlayingBeforeHideRef.current = true;
          current.pause();
          setIsPlaying(false);
        } else {
          wasPlayingBeforeHideRef.current = false;
        }
      } else if (
        wasPlayingBeforeHideRef.current &&
        !isMutedRef.current &&
        hasStartedRef.current
      ) {
        wasPlayingBeforeHideRef.current = false;
        void current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelFade();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      audio.pause();
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [src, cancelFade]);

  const persistMuted = useCallback((nextMuted: boolean) => {
    setIsMuted(nextMuted);
    isMutedRef.current = nextMuted;
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    try {
      window.localStorage.setItem(MUTE_STORAGE_KEY, String(nextMuted));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const unlock = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    audio.muted = isMutedRef.current;
    void audio.play().catch(() => {
      // Ignore if audio file is not present yet
    });
  }, []);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    hasStartedRef.current = true;
    audio.muted = isMutedRef.current;
    try {
      await audio.play();
      setIsPlaying(!isMutedRef.current);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const playWithFade = useCallback(
    async (targetVolume: number, durationMs: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      cancelFade();
      hasStartedRef.current = true;
      audio.muted = isMutedRef.current;

      const clampedTarget = Math.max(0, Math.min(1, targetVolume));
      audio.volume = 0;

      try {
        await audio.play();
        setIsPlaying(!isMutedRef.current);
      } catch {
        setIsPlaying(false);
        return;
      }

      if (durationMs <= 0) {
        audio.volume = clampedTarget;
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        const elapsed = now - startTime;
        const ratio = Math.min(1, elapsed / durationMs);
        audio.volume = clampedTarget * ratio;
        if (ratio < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
        }
      };
      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelFade();
    audio.pause();
    setIsPlaying(false);
  }, [cancelFade]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMutedRef.current) {
      persistMuted(false);
      if (audio.volume === 0) {
        audio.volume = 0.5;
      }
      if (hasStartedRef.current || audio.paused) {
        hasStartedRef.current = true;
        void audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    } else {
      persistMuted(true);
      audio.pause();
      setIsPlaying(false);
    }
  }, [persistMuted]);

  return {
    isPlaying,
    isMuted,
    isReady,
    toggle,
    play,
    pause,
    unlock,
    playWithFade,
  };
}
