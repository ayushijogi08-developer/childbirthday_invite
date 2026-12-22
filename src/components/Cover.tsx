import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Pointer } from 'lucide-react';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import bgCover from '../assets/bg-sky-clouds-hills.jpg';
import cloudsFront from '../assets/cover-clouds-front.png';
import balloonCover from '../assets/hot-air-balloon-badge.png';
import balloonMint from '../assets/balloon-mint.png';
import balloonBlue from '../assets/balloon-blue.png';
import cloud1 from '../assets/cloud-1.png';
import cloud2 from '../assets/cloud-2.png';
import starYellow from '../assets/star-yellow.png';
import { FoilSweep } from './FoilSweep';
import { CONFETTI_COLORS } from '../utils/confetti';
import { triggerHaptic } from '../utils/haptics';

type LaunchPhase = 'idle' | 'squish' | 'lift' | 'fading';

interface StarSpec {
  top: string;
  left: string;
  size: number;
  delay: number;
}

const STARS: readonly StarSpec[] = [
  { top: '9%', left: '14%', size: 22, delay: 0 },
  { top: '14%', left: '78%', size: 18, delay: 0.45 },
  { top: '24%', left: '22%', size: 16, delay: 0.9 },
  { top: '22%', left: '84%', size: 20, delay: 1.35 },
  { top: '62%', left: '12%', size: 18, delay: 1.8 },
  { top: '68%', left: '82%', size: 22, delay: 2.15 },
];

interface CoverProps {
  onUnlockAudio: () => void;
  onStartAudio: () => void;
  onFadeStart: () => void;
  onComplete: () => void;
}

export function Cover({
  onUnlockAudio,
  onStartAudio,
  onFadeStart,
  onComplete,
}: CoverProps) {
  const { t } = useLang();
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<LaunchPhase>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const handleTap = () => {
    if (phase !== 'idle') return;

    triggerHaptic(10);
    onUnlockAudio();

    if (prefersReducedMotion) {
      setPhase('fading');
      onFadeStart();
      onStartAudio();
      void confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: CONFETTI_COLORS,
        shapes: ['circle'],
        scalar: 1.4,
        disableForReducedMotion: true,
      });
      schedule(onComplete, 950);
      return;
    }

    setPhase('squish');

    schedule(() => {
      setPhase('lift');
    }, 150);

    schedule(() => {
      void confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.7 },
        colors: CONFETTI_COLORS,
        shapes: ['circle'],
        scalar: 1.4,
        disableForReducedMotion: true,
      });
    }, 300);

    schedule(() => {
      onStartAudio();
    }, 600);

    schedule(() => {
      setPhase('fading');
      onFadeStart();
    }, 750);

    schedule(() => {
      onComplete();
    }, 1700);
  };

  const balloonAnimate = (() => {
    if (prefersReducedMotion) {
      return { y: 0, rotate: 0, scale: 1 };
    }
    if (phase === 'squish') {
      return { y: 0, rotate: 0, scale: 0.94 };
    }
    if (phase === 'lift' || phase === 'fading') {
      return { y: '-120vh', rotate: 0, scale: 0.9 };
    }
    return {
      y: [-5, 5],
      rotate: [-2, 2],
      scale: 1,
    };
  })();

  const balloonTransition = (() => {
    if (prefersReducedMotion) {
      return { duration: 0 };
    }
    if (phase === 'squish') {
      return { duration: 0.15, ease: 'easeOut' as const };
    }
    if (phase === 'lift' || phase === 'fading') {
      return {
        y: { type: 'spring' as const, stiffness: 120, damping: 14 },
        scale: { duration: 0.4, ease: 'easeOut' as const },
        rotate: { duration: 0.2 },
      };
    }
    return {
      y: {
        duration: 4.5,
        ease: 'easeInOut' as const,
        repeat: Infinity,
        repeatType: 'reverse' as const,
      },
      rotate: {
        duration: 4.5,
        ease: 'easeInOut' as const,
        repeat: Infinity,
        repeatType: 'reverse' as const,
      },
    };
  })();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'fading' ? 0 : 1 }}
      transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
      className="fixed inset-0 z-40 flex justify-center bg-sky"
    >
      <div className="relative flex min-h-[100svh] w-full max-w-[430px] flex-col items-center justify-center overflow-hidden bg-sky shadow-xl">
        <img
          src={bgCover}
          alt=""
          aria-hidden="true"
          width={430}
          height={932}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
        />
        <img
          src={cloudsFront}
          alt=""
          aria-hidden="true"
          width={430}
          height={160}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] w-full select-none"
        />

        {/* Drifting clouds */}
        <motion.img
          src={cloud1}
          alt=""
          aria-hidden="true"
          width={144}
          height={96}
          initial={prefersReducedMotion ? false : { x: -30 }}
          animate={prefersReducedMotion ? { x: 0 } : { x: [-30, 30] }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 25,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatType: 'reverse',
                }
          }
          className="pointer-events-none absolute top-[12%] -left-10 w-36 select-none opacity-85"
        />
        <motion.img
          src={cloud2}
          alt=""
          aria-hidden="true"
          width={128}
          height={86}
          initial={prefersReducedMotion ? false : { x: 30 }}
          animate={prefersReducedMotion ? { x: 0 } : { x: [30, -30] }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 25,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatType: 'reverse',
                }
          }
          className="pointer-events-none absolute top-[26%] -right-8 w-32 select-none opacity-85"
        />

        {/* 6 twinkling stars */}
        {STARS.map((star, index) => (
          <motion.img
            key={index}
            src={starYellow}
            alt=""
            aria-hidden="true"
            width={star.size}
            height={star.size}
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
            }}
            initial={prefersReducedMotion ? false : { opacity: 0.4 }}
            animate={prefersReducedMotion ? { opacity: 0.9 } : { opacity: [0.4, 1] }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 2.5,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatType: 'reverse',
                    delay: star.delay,
                  }
            }
            className="pointer-events-none absolute h-auto select-none"
          />
        ))}

        <div className="pointer-events-none absolute inset-x-0 top-[6%] z-10 flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-[#C9A24B]/70" />
            <span className="text-[12px] font-bold uppercase tracking-[0.28em] text-honey">
              {t(INVITE.coverEyebrow)}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-[#C9A24B]/70" />
          </div>
          <p className="px-6 font-display text-[length:clamp(26px,3.8svh,34px)] font-bold leading-tight text-navy [text-wrap:balance]">
            {t(INVITE.coverTitle)}
          </p>
        </div>

        {[
          { src: balloonMint, className: 'left-[7%] top-[30%] w-9', dur: 7 },
          { src: balloonBlue, className: 'right-[9%] top-[48%] w-11', dur: 9 },
          { src: balloonMint, className: 'left-[16%] top-[72%] w-7', dur: 8 },
        ].map((b, i) => (
          <motion.img
            key={i}
            src={b.src}
            alt=""
            aria-hidden="true"
            width={44}
            height={60}
            className={`pointer-events-none absolute select-none opacity-60 ${b.className}`}
            animate={prefersReducedMotion ? { y: 0 } : { y: [0, -14] }}
            transition={{ duration: b.dur, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
          />
        ))}

        {/* Whole balloon + pill label as tap target */}
        <button
          type="button"
          onClick={handleTap}
          disabled={phase !== 'idle'}
          aria-label={t(INVITE.tapToLiftOff)}
          className="relative z-10 flex flex-col items-center gap-6 px-6 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded-3xl cursor-pointer"
        >
          <motion.div
            animate={balloonAnimate}
            transition={balloonTransition}
            className="relative flex items-center justify-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(255,233,168,0.6),transparent_65%)]"
            />
            <img
              src={balloonCover}
              alt=""
              aria-hidden="true"
              width={240}
              height={320}
              className="h-[min(320px,34svh)] w-auto max-w-[70vw] select-none"
            />
            <FoilSweep className="!absolute pointer-events-none top-[36%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full foil-bg p-[2px]">
              <span
                aria-hidden="true"
                className="flex h-[min(110px,11.7svh)] w-[min(110px,11.7svh)] items-center justify-center rounded-full bg-[#FFFDF2] font-display text-[length:min(92px,9.8svh)] font-bold leading-none text-navy select-none"
              >
                {t(INVITE.initial)}
              </span>
            </FoilSweep>
          </motion.div>

          <div
            aria-hidden="true"
            className={`pointer-events-none -mt-3 h-4 w-36 rounded-full bg-navy/15 blur-md transition-opacity duration-300 ${
              phase === 'idle' ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <motion.span
            animate={{ opacity: phase === 'idle' ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="relative inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#FFFDF8] px-7 py-2.5 font-display text-[18px] font-semibold text-navy shadow-[0_10px_24px_rgba(51,70,107,0.16)] ring-1 ring-[#C9A24B]/70 outline outline-[3px] outline-offset-[4px] outline-[#FFE9A8]"
          >
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#C9A24B]/60"
              animate={prefersReducedMotion ? { opacity: 0 } : { scale: [1, 1.3], opacity: [0.7, 0] }}
              transition={{ duration: 2, ease: 'easeOut', repeat: Infinity }}
            />
            <Pointer aria-hidden="true" size={18} />
            {t(INVITE.tapToLiftOff)}
          </motion.span>
        </button>
      </div>
    </motion.div>
  );
}
