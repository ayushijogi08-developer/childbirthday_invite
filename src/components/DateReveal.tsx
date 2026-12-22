import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CalendarPlus } from 'lucide-react';
import { INVITE, type LocalizedText } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useCountdown } from '../hooks/useCountdown';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from './Section';
import { CloudCard } from './CloudCard';
import { CandyButton } from './CandyButton';
import { FoilSweep } from './FoilSweep';
import { downloadCalendarFile } from '../utils/calendar';
import { CONFETTI_COLORS } from '../utils/confetti';
import { triggerHaptic } from '../utils/haptics';
import foilStar from '../assets/ornaments/foil-star.png';
import bgDate from '../assets/bg-stars-clouds.jpg';
import balloonPeach from '../assets/balloon-peach.png';
import balloonMint from '../assets/balloon-mint.png';
import balloonBlue from '../assets/balloon-blue.png';

type BalloonState = 'idle' | 'popping' | 'popped';

interface BalloonSlotSpec {
  id: 'day' | 'month' | 'year';
  image: string;
  duration: number;
  value: LocalizedText;
}

const SLOTS: readonly BalloonSlotSpec[] = [
  { id: 'day', image: balloonPeach, duration: 4, value: INVITE.dateParts.day },
  { id: 'month', image: balloonMint, duration: 5, value: INVITE.dateParts.month },
  { id: 'year', image: balloonBlue, duration: 4.5, value: INVITE.dateParts.year },
];

function formatTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

interface FlipCardProps {
  value: string;
  label: string;
  prefersReducedMotion: boolean;
}

function FlipCard({ value, label, prefersReducedMotion }: FlipCardProps) {
  const prevValueRef = useRef(value);
  const [displayPrev, setDisplayPrev] = useState(value);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    if (prevValueRef.current === value) return;

    if (prefersReducedMotion) {
      prevValueRef.current = value;
      setDisplayPrev(value);
      setIsFlipping(false);
      return;
    }

    setDisplayPrev(prevValueRef.current);
    setIsFlipping(true);
    prevValueRef.current = value;

    const timer = window.setTimeout(() => {
      setDisplayPrev(value);
      setIsFlipping(false);
    }, 400);

    return () => window.clearTimeout(timer);
  }, [value, prefersReducedMotion]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className="relative flex h-[64px] w-full items-center justify-center overflow-hidden rounded-2xl bg-cloud shadow-md ring-1 ring-navy/10"
        style={{ perspective: '600px' }}
      >
        <span className="font-display text-[32px] min-[360px]:text-[40px] font-bold leading-none text-navy">
          {value}
        </span>

        {isFlipping && !prefersReducedMotion && (
          <motion.div
            key={`top-${value}`}
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: 0.2, ease: 'easeIn' }}
            style={{ transformOrigin: 'bottom center', backfaceVisibility: 'hidden' }}
            className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-cloud flex items-end justify-center"
          >
            <span className="translate-y-1/2 font-display text-[32px] min-[360px]:text-[40px] font-bold leading-none text-navy">
              {displayPrev}
            </span>
          </motion.div>
        )}

        {isFlipping && !prefersReducedMotion && (
          <motion.div
            key={`bottom-${value}`}
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 0.2, delay: 0.2, ease: 'easeOut' }}
            style={{ transformOrigin: 'top center', backfaceVisibility: 'hidden' }}
            className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-cloud flex items-start justify-center"
          >
            <span className="-translate-y-1/2 font-display text-[32px] min-[360px]:text-[40px] font-bold leading-none text-navy">
              {value}
            </span>
          </motion.div>
        )}
      </div>

      <span className="text-[14px] font-bold uppercase tracking-wider text-navy/75">
        {label}
      </span>
    </div>
  );
}

export default function DateReveal() {
  const { t } = useLang();
  const prefersReducedMotion = useReducedMotion();
  const countdown = useCountdown(INVITE.dateISO);

  const [states, setStates] = useState<Record<'day' | 'month' | 'year', BalloonState>>({
    day: 'idle',
    month: 'idle',
    year: 'idle',
  });
  const [finaleTriggered, setFinaleTriggered] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const allPopped =
    states.day === 'popped' &&
    states.month === 'popped' &&
    states.year === 'popped';

  useEffect(() => {
    if (!allPopped || finaleTriggered) return;
    setFinaleTriggered(true);

    if (prefersReducedMotion) return;

    const burstDelays = [350, 800, 1250];
    burstDelays.forEach((delay, idx) => {
      const id = window.setTimeout(() => {
        void confetti({
          particleCount: 36,
          spread: 80,
          ticks: 120,
          origin: {
            x: idx % 2 === 0 ? 0.35 : 0.65,
            y: 0.55,
          },
          colors: CONFETTI_COLORS,
          shapes: ['circle'],
          scalar: 1.4,
          disableForReducedMotion: true,
        });
      }, delay);
      timersRef.current.push(id);
    });
  }, [allPopped, finaleTriggered, prefersReducedMotion]);

  const handlePop = (
    id: 'day' | 'month' | 'year',
    event: MouseEvent<HTMLButtonElement>
  ) => {
    if (states[id] !== 'idle') return;

    triggerHaptic(10);

    if (!prefersReducedMotion) {
      const rect = event.currentTarget.getBoundingClientRect();
      const originX = (rect.left + rect.width / 2) / window.innerWidth;
      const originY = (rect.top + rect.height / 2) / window.innerHeight;

      void confetti({
        particleCount: 30,
        spread: 55,
        ticks: 90,
        origin: { x: originX, y: originY },
        colors: CONFETTI_COLORS,
        shapes: ['circle'],
        scalar: 1.4,
        disableForReducedMotion: true,
      });

      setStates((prev) => ({ ...prev, [id]: 'popping' }));
      const timerId = window.setTimeout(() => {
        setStates((prev) => ({ ...prev, [id]: 'popped' }));
      }, 270);
      timersRef.current.push(timerId);
    } else {
      setStates((prev) => ({ ...prev, [id]: 'popped' }));
    }
  };

  const handleSaveTheDate = () => {
    downloadCalendarFile({
      title: t(INVITE.calendar.title),
      description: t(INVITE.calendar.description),
      location: t(INVITE.calendar.location),
      startISO: INVITE.calendar.startISO,
      endISO: INVITE.calendar.endISO,
    });
  };

  return (
    <Section
      id="date-reveal"
      ariaLabel="Save the date"
      bgImage={bgDate}
      topBlendColor="#D6ECFA"
      bottomBlendColor="#E2F1FA"
      className="!min-h-[82svh]"
      contentClassName="items-center justify-center"
    >
      <CloudCard ribbon className="space-y-4 text-center">
        {/* Title + Hint at top */}
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2">
            <FoilSweep className="inline-flex rounded-full foil-bg p-1">
              <img
                src={foilStar}
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                className="h-5 w-5 select-none mix-blend-multiply"
              />
            </FoilSweep>
            <h2 className="font-display text-[32px] sm:text-[36px] font-bold leading-tight text-navy">
              {t(INVITE.dateRevealTitle)}
            </h2>
          </div>
          <p
            aria-hidden={allPopped}
            className={`font-script text-[24px] font-semibold text-honey transition-opacity duration-500 ${
              allPopped ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {t(INVITE.dateRevealHint)}
          </p>
        </div>

        {/* 3 Balloons / Fixed Slots Row */}
        <div className="grid grid-cols-3 gap-2.5">
          {SLOTS.map((slot) => {
            const slotState = states[slot.id];
            return (
              <div
                key={slot.id}
                className="relative flex h-24 w-full items-center justify-center"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl border-2 border-dashed border-navy/25 bg-sky/20"
                />

                {slotState === 'popped' && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 260, damping: 18 }
                    }
                    className="relative z-10 flex h-full w-full items-center justify-center rounded-2xl bg-cloud shadow-md ring-1 ring-navy/10 px-1"
                  >
                    <span className="font-display text-[32px] min-[360px]:text-[40px] font-bold leading-none text-navy">
                      {t(slot.value)}
                    </span>
                  </motion.div>
                )}

                {slotState !== 'popped' && (
                  <button
                    type="button"
                    onClick={(e) => handlePop(slot.id, e)}
                    disabled={slotState !== 'idle'}
                    aria-label={`${t(INVITE.dateRevealTitle)} — ${t(slot.value)}`}
                    className="relative z-10 flex min-h-[56px] min-w-[56px] h-full w-full items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded-2xl cursor-pointer"
                  >
                    <motion.img
                      src={slot.image}
                      alt=""
                      aria-hidden="true"
                      width={88}
                      height={117}
                      animate={
                        slotState === 'popping'
                          ? { scale: [1, 1.15, 0], opacity: [1, 1, 0] }
                          : prefersReducedMotion
                            ? { y: 0 }
                            : { y: [-4, 4] }
                      }
                      transition={
                        slotState === 'popping'
                          ? { duration: 0.27, times: [0, 0.44, 1], ease: 'easeOut' }
                          : prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: slot.duration,
                                ease: 'easeInOut',
                                repeat: Infinity,
                                repeatType: 'reverse',
                              }
                      }
                      className="h-auto w-[88px] max-w-full select-none"
                    />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Date line, Countdown, and Save the date button directly below when all 3 are popped */}
        <div
          aria-hidden={!allPopped}
          className={`space-y-4 pt-2 transition-[opacity,visibility] duration-500 ${
            allPopped ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
        >
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: 'easeOut' }
              }
              className="font-display text-[20px] font-semibold text-navy"
            >
              {t(INVITE.dateDisplay)}, {t(INVITE.timeDisplay)}
            </motion.p>

            <motion.div
              aria-live="polite"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.2 }
              }
            >
              {countdown.isComplete ? (
                <p className="font-display text-[22px] font-bold text-honey">
                  {t(INVITE.countdownLabels.celebratingNow)}
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-2.5">
                  <FlipCard
                    value={formatTwoDigits(countdown.days)}
                    label={t(INVITE.countdownLabels.days)}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                  <FlipCard
                    value={formatTwoDigits(countdown.hours)}
                    label={t(INVITE.countdownLabels.hours)}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                  <FlipCard
                    value={formatTwoDigits(countdown.minutes)}
                    label={t(INVITE.countdownLabels.minutes)}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
              )}
            </motion.div>

            <CandyButton
              variant="butter"
              onClick={handleSaveTheDate}
              className="w-full"
            >
              <CalendarPlus className="h-5 w-5" aria-hidden="true" />
              <span>{t(INVITE.saveTheDateButton)}</span>
            </CandyButton>
        </div>
      </CloudCard>
    </Section>
  );
}
