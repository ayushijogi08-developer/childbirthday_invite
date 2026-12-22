import { useEffect, useState } from 'react';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  isComplete: boolean;
}

function calculateTimeLeft(targetMs: number): CountdownTime {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, isComplete: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  return { days, hours, minutes, isComplete: false };
}

export function useCountdown(targetDateISO: string): CountdownTime {
  const targetMs = new Date(targetDateISO).getTime();
  const [timeLeft, setTimeLeft] = useState<CountdownTime>(() =>
    calculateTimeLeft(targetMs)
  );

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetMs));

    const now = Date.now();
    const msUntilNextMinute = 60_000 - (now % 60_000);
    let intervalId: number | undefined;

    const timeoutId = window.setTimeout(() => {
      setTimeLeft(calculateTimeLeft(targetMs));
      intervalId = window.setInterval(() => {
        setTimeLeft(calculateTimeLeft(targetMs));
      }, 60_000);
    }, msUntilNextMinute);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [targetMs]);

  return timeLeft;
}
