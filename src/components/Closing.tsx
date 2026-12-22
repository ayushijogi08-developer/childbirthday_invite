import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Share2 } from 'lucide-react';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from './Section';
import { CloudCard } from './CloudCard';
import { CandyButton } from './CandyButton';
import { FoilSweep } from './FoilSweep';
import foilStar from '../assets/ornaments/foil-star.png';
import bgClosing from '../assets/bg-peach-moon-hills.jpg';
import bearBasket from '../assets/bear-hot-air-balloon.png';
import starYellow from '../assets/star-yellow.png';
import cloud1 from '../assets/cloud-1.png';
import cloud2 from '../assets/cloud-2.png';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StarSpec {
  top: string;
  left: string;
  size: number;
  delay: number;
}

const STARS: readonly StarSpec[] = [
  { top: '12%', left: '14%', size: 20, delay: 0 },
];

export default function Closing() {
  const { t } = useLang();
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleShare = async () => {
    const shareData: ShareData = {
      title: t(INVITE.calendar.title),
      text: t(INVITE.thankYou.message),
      url: window.location.href,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <Section
      id="closing"
      ariaLabel="Thank you"
      bgImage={bgClosing}
      topBlendColor="#F7D9C8"
      bottomBlendColor="#D7E6DA"
      contentClassName="items-center justify-center gap-5 relative pb-24"
    >
      {/* Twinkling star */}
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
                  duration: 2.4,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatType: 'reverse',
                  delay: star.delay,
                }
          }
          className="pointer-events-none absolute h-auto select-none"
        />
      ))}

      {/* 1. Bear in basket (180px) surrounded by clouds */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.5, ease: EASE_OUT, delay: 0 }
        }
        className="relative z-10 flex w-full items-center justify-center"
      >
        <img
          src={cloud1}
          alt=""
          aria-hidden="true"
          width={112}
          height={75}
          className="pointer-events-none absolute left-1 top-8 w-28 select-none opacity-85"
        />
        <img
          src={cloud2}
          alt=""
          aria-hidden="true"
          width={104}
          height={70}
          className="pointer-events-none absolute right-1 top-4 w-26 select-none opacity-85"
        />

        <motion.div
          animate={prefersReducedMotion ? { y: 0 } : { y: [-5, 5] }}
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
          className="relative z-10"
        >
          <motion.img
            src={bearBasket}
            alt=""
            aria-hidden="true"
            width={180}
            height={220}
            animate={prefersReducedMotion ? { rotate: 0 } : { rotate: [-4, 4] }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 2.4,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }
            }
            className="h-auto w-[180px] select-none drop-shadow-md"
          />
        </motion.div>
      </motion.div>

      {/* 2. CloudCard */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.5, ease: EASE_OUT, delay: 0.15 }
        }
        className="relative z-10 w-full"
      >
        <CloudCard ribbon className="space-y-4 text-center">
          {/* Row of small gold stars */}
          <FoilSweep className="mx-auto inline-flex items-center justify-center gap-2 rounded-full px-3 py-1">
            {[0, 1, 2, 3, 4].map((idx) => (
              <img
                key={idx}
                src={foilStar}
                alt=""
                aria-hidden="true"
                width={18}
                height={18}
                className="h-[18px] w-[18px] select-none mix-blend-multiply"
              />
            ))}
          </FoilSweep>

          {/* 3. Text */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: EASE_OUT, delay: 0.3 }
            }
            className="space-y-2.5"
          >
            <p className="text-[20px] font-semibold leading-relaxed text-navy">
              {t(INVITE.thankYou.message)}
            </p>
            <p className="text-[18px] font-medium leading-relaxed text-navy/85">
              {t(INVITE.thankYou.subtitle)}
            </p>
            <p className="font-script text-[24px] font-semibold text-honey">
              {t(INVITE.thankYou.signature)}
            </p>
          </motion.div>

          {/* 4. Share button */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: EASE_OUT, delay: 0.45 }
            }
          >
            <CandyButton
              variant="peach"
              onClick={() => {
                void handleShare();
              }}
              className="w-full"
            >
              {copied ? (
                <>
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <span>{t(INVITE.thankYou.linkCopied)}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                  <span>{t(INVITE.thankYou.shareButton)}</span>
                </>
              )}
            </CandyButton>
          </motion.div>
        </CloudCard>
      </motion.div>

      {/* Final Back to top chip */}
      <button
        type="button"
        onClick={handleBackToTop}
        className="relative z-10 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-cloud/95 px-5 py-2 font-display text-[16px] font-semibold text-navy shadow-sm ring-1 ring-navy/10 transition hover:bg-cloud"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
        <span>{t(INVITE.thankYou.backToTop)}</span>
      </button>
    </Section>
  );
}
