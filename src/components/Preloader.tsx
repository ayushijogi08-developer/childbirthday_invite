import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import balloonPeach from '../assets/balloon-peach.png';
import bgSkyCloudsHills from '../assets/bg-sky-clouds-hills.jpg';
import bgBuntingClouds from '../assets/bg-bunting-clouds.jpg';
import bearBirthday from '../assets/bear-birthday.jpg';
import balloonOne from '../assets/balloon-number-1.png';
import photoRing from '../assets/wreath-clouds-stars.png';
import bearBasket from '../assets/bear-hot-air-balloon.png';
import cloudWaveDivider from '../assets/cloud-wave-divider.png';
import balloonCover from '../assets/hot-air-balloon-badge.png';
import cloud1 from '../assets/cloud-1.png';
import cloud2 from '../assets/cloud-2.png';
import starYellow from '../assets/star-yellow.png';

const PRELOAD_IMAGES: readonly string[] = [
  balloonPeach,
  bgSkyCloudsHills,
  bgBuntingClouds,
  bearBirthday,
  balloonOne,
  photoRing,
  bearBasket,
  cloudWaveDivider,
  balloonCover,
  cloud1,
  cloud2,
  starYellow,
];

const MIN_SHOW_MS = 1200;
const MAX_SHOW_MS = 2500;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
    if (img.complete) {
      resolve();
    }
  });
}

export function Preloader() {
  const { t } = useLang();
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const totalTasks = PRELOAD_IMAGES.length + 1;
    let completed = 0;

    const markTaskDone = () => {
      completed += 1;
      if (!cancelled) {
        setProgress(Math.min(1, completed / totalTasks));
      }
    };

    const imagePromises = PRELOAD_IMAGES.map((src) =>
      preloadImage(src).then(markTaskDone)
    );

    const fontsPromise =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.then(markTaskDone, markTaskDone)
        : Promise.resolve().then(markTaskDone);

    const assetsReady = Promise.all([...imagePromises, fontsPromise]);
    const minWait = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MIN_SHOW_MS);
    });
    const maxWait = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MAX_SHOW_MS);
    });

    void Promise.race([Promise.all([assetsReady, minWait]), maxWait]).then(
      () => {
        if (!cancelled) {
          setProgress(1);
          setIsVisible(false);
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-sky px-6 text-center"
        >
          <div className="flex h-44 w-full items-center justify-center">
            {prefersReducedMotion ? (
              <img
                src={balloonPeach}
                alt=""
                aria-hidden="true"
                width={72}
                height={96}
                className="h-auto w-[72px] select-none"
              />
            ) : (
              <motion.img
                src={balloonPeach}
                alt=""
                aria-hidden="true"
                width={72}
                height={96}
                initial={{ y: 40, x: -6 }}
                animate={{ y: [40, -40], x: [-6, 6] }}
                transition={{
                  y: {
                    duration: 1.6,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatType: 'reverse',
                  },
                  x: {
                    duration: 1.6,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatType: 'reverse',
                  },
                }}
                className="h-auto w-[72px] select-none"
              />
            )}
          </div>

          <div className="mt-2 w-44 overflow-hidden rounded-full bg-cloud/75 h-2">
            <motion.div
              className="h-full w-full rounded-full bg-peach"
              style={{ transformOrigin: 'left' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>

          <p className="mt-4 font-display text-[18px] font-semibold text-navy">
            {t(INVITE.preloaderText)}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
