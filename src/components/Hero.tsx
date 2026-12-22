import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from './Section';
import { FoilSweep } from './FoilSweep';
import bgHero from '../assets/bg-bunting-clouds.jpg';
import balloonOne from '../assets/balloon-number-1.png';
import photoRing from '../assets/wreath-clouds-stars.png';
import bearBasket from '../assets/bear-hot-air-balloon.png';
import balloonMint from '../assets/balloon-mint.png';
import balloonBlue from '../assets/balloon-blue.png';
import cloud1 from '../assets/cloud-1.png';
import cloud3 from '../assets/cloud-3.png';
import foilStar from '../assets/ornaments/foil-star.png';
import sparkleYellow from '../assets/sparkle-yellow.png';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { t } = useLang();
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="hero"
      ariaLabel="Hero"
      bgImage={bgHero}
      topBlendColor="#CFE8F7"
      bottomBlendColor="#F3F5E8"
      className="h-[100svh] max-h-[100svh]" contentClassName="relative justify-between !pt-3 !pb-1"
    >
      {/* Drifting clouds */}
      <motion.img
        src={cloud1}
        alt=""
        aria-hidden="true"
        width={128}
        height={86}
        initial={prefersReducedMotion ? false : { x: -24 }}
        animate={prefersReducedMotion ? { x: 0 } : { x: [-24, 24] }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 24,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'reverse',
              }
        }
        className="pointer-events-none absolute top-[14%] -left-10 w-32 select-none opacity-80"
      />
      <motion.img
        src={cloud3}
        alt=""
        aria-hidden="true"
        width={112}
        height={75}
        initial={prefersReducedMotion ? false : { x: 24 }}
        animate={prefersReducedMotion ? { x: 0 } : { x: [24, -24] }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 26,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'reverse',
              }
        }
        className="pointer-events-none absolute top-[22%] -right-8 w-28 select-none opacity-80"
      />

      {/* 2 floating small balloons at edges */}
      <motion.img
        src={balloonMint}
        alt=""
        aria-hidden="true"
        width={48}
        height={64}
        animate={prefersReducedMotion ? { y: 0 } : { y: [0, -30] }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 9,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'reverse',
              }
        }
        className="pointer-events-none absolute top-[44%] left-2 w-12 select-none opacity-90"
      />
      <motion.img
        src={balloonBlue}
        alt=""
        aria-hidden="true"
        width={48}
        height={64}
        animate={prefersReducedMotion ? { y: 0 } : { y: [-30, 0] }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 10,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'reverse',
                delay: 1.5,
              }
        }
        className="pointer-events-none absolute top-[38%] right-2 w-12 select-none opacity-90"
      />

      {/* Main stacked layout */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center gap-2 py-1">
        {/* 1. Lead line */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.33 }
          }
          className="font-script text-[length:clamp(18px,3svh,24px)] font-semibold leading-snug text-honey"
        >
          {t(INVITE.heroLead)}
        </motion.p>

        {/* 2. Balloon "1" + 3. Circular baby photo inside cutout with cloud-ring + thin gold ring */}
        <div className="relative flex h-[34svh] max-h-[293px] min-h-[180px] w-full items-center justify-center">
          {/* 3 twinkling sparkle accents around the "1" */}
          <motion.img
            src={sparkleYellow}
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
            animate={prefersReducedMotion ? { opacity: 0.9 } : { opacity: [0.35, 1] }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 2.2, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }
            }
            className="pointer-events-none absolute top-4 left-[18%] h-5 w-5 select-none"
          />
          <motion.img
            src={sparkleYellow}
            alt=""
            aria-hidden="true"
            width={28}
            height={28}
            animate={prefersReducedMotion ? { opacity: 0.9 } : { opacity: [1, 0.35] }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 2.6, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse', delay: 0.4 }
            }
            className="pointer-events-none absolute top-8 right-[16%] h-7 w-7 select-none"
          />
          <motion.img
            src={sparkleYellow}
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            animate={prefersReducedMotion ? { opacity: 0.9 } : { opacity: [0.4, 1] }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 3, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse', delay: 0.8 }
            }
            className="pointer-events-none absolute bottom-6 left-[20%] h-6 w-6 select-none"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.48 }
            }
            className="flex flex-col items-center justify-center"
          >
            <FoilSweep className="relative rounded-3xl">
              <motion.img
                src={balloonOne}
                alt=""
                aria-hidden="true"
                width={220}
                height={293}
                animate={prefersReducedMotion ? { y: 0 } : { y: [-4, 4] }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 5,
                        ease: 'easeInOut',
                        repeat: Infinity,
                        repeatType: 'reverse',
                      }
                }
                className="h-[34svh] max-h-[293px] min-h-[180px] w-auto select-none"
              />
            </FoilSweep>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    type: 'spring',
                    stiffness: 140,
                    damping: 15,
                    delay: 0.63,
                  }
            }
            className="absolute inset-0 flex items-center justify-center"
          >
            {/* Soft cloud-ring behind the photo */}
            <img
              src={photoRing}
              alt=""
              aria-hidden="true"
              width={196}
              height={196}
              className="pointer-events-none absolute h-[min(196px,26svh)] w-[min(196px,26svh)] select-none opacity-90"
            />
            {/* Thin gold ring around the circular baby photo */}
            <div className="relative rounded-full foil-bg p-[3px] shadow-md">
              <img
                src={INVITE.heroPhoto}
                alt={t(INVITE.childName)}
                width={148}
                height={148}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.closest('.foil-bg')?.setAttribute('hidden', '');
                }}
                className="h-[min(148px,19svh)] w-[min(148px,19svh)] rounded-full border-[4px] border-cloud object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* 4. Child Name + Gold-foil underline wave + Increased spacing before "turns ONE!" */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-col items-center gap-2">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.78 }
              }
              className="relative inline-flex items-center justify-center rounded-full bg-[#FFFDF8] ring-2 ring-butter px-7 py-2.5 shadow-[0_10px_24px_rgba(51,70,107,0.12)]"
            >
              <motion.img
                src={foilStar}
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                animate={prefersReducedMotion ? { opacity: 0.95 } : { opacity: [0.5, 1] }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 2.2, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }
                }
                className="pointer-events-none absolute -top-4 -left-5 h-5 w-5 select-none"
              />
              <motion.img
                src={foilStar}
                alt=""
                aria-hidden="true"
                width={28}
                height={28}
                animate={prefersReducedMotion ? { opacity: 0.95 } : { opacity: [1, 0.5] }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 2.5, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse', delay: 0.5 }
                }
                className="pointer-events-none absolute -top-5 -right-6 h-7 w-7 select-none"
              />
              <motion.img
                src={foilStar}
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                animate={prefersReducedMotion ? { opacity: 0.95 } : { opacity: [0.55, 1] }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 2.8, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse', delay: 1.0 }
                }
                className="pointer-events-none absolute -bottom-4 -left-4 h-6 w-6 select-none"
              />

              <h1 className="font-display text-[length:clamp(40px,7.5svh,64px)] font-bold leading-none text-navy">
                {t(INVITE.childName)}
              </h1>
            </motion.div>

            {/* Gold-foil underline wave */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 14"
              width={180}
              height={14}
              className="h-3.5 w-44 select-none"
            >
              <defs>
                <linearGradient id="heroFoilWave" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E9C46A" />
                  <stop offset="50%" stopColor="#FFE9A8" />
                  <stop offset="100%" stopColor="#D9A441" />
                </linearGradient>
              </defs>
              <path
                d="M4 7 Q 24 1, 45 7 T 90 7 T 135 7 T 176 7"
                fill="none"
                stroke="url(#heroFoilWave)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 5. "turns ONE!" */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.93 }
            }
            style={{
              WebkitTextStroke: '2px #33466B',
              paintOrder: 'stroke fill',
              textShadow: '0 4px 0 #F4A58A',
            }}
            className="font-display text-[length:clamp(26px,4.8svh,38px)] font-bold leading-tight text-peach"
          >
            {t(INVITE.turnsOneLabel)}
          </motion.p>

          {/* 6. Date & venue chip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.7, ease: EASE_OUT_EXPO, delay: 1.0 }
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF8]/95 px-4 py-1.5 text-[15px] font-semibold text-navy ring-2 ring-butter shadow-sm"
          >
            <span>{t(INVITE.dateDisplay)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(INVITE.city)}</span>
          </motion.div>
        </div>
      </div>

      {/* 6. Bear in basket (smaller, tucked into bottom-right corner) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.7, ease: EASE_OUT_EXPO, delay: 1.08 }
        }
        className="pointer-events-none absolute bottom-3 right-2 z-10"
      >
        <motion.img
          src={bearBasket}
          alt=""
          aria-hidden="true"
          width={84}
          height={105}
          animate={prefersReducedMotion ? { y: 0 } : { y: [4, -4] }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 5,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatType: 'reverse',
                  delay: 1.25,
                }
          }
          className="h-auto w-[min(84px,11svh)] select-none drop-shadow-sm"
        />
      </motion.div>

      {/* Scroll cue */}
      <div className="relative z-10 flex flex-col items-center gap-1 pb-0 text-[16px] font-semibold text-navy/80">
        <span>{t(INVITE.scrollHint)}</span>
        <motion.div
          animate={prefersReducedMotion ? { y: 0 } : { y: [0, 6] }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 1.1,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatType: 'reverse',
                }
          }
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      </div>
    </Section>
  );
}
