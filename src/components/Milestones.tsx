import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Hand } from 'lucide-react';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from './Section';
import { FoilSweep } from './FoilSweep';
import foilStar from '../assets/ornaments/foil-star.png';
import bgMilestones from '../assets/bg-cloud-border.jpg';

const CHIP_COLORS = ['bg-peach', 'bg-mint', 'bg-butter', 'bg-sky'] as const;
const PASTEL_PLACEHOLDERS = [
  'bg-peach/35',
  'bg-mint/35',
  'bg-butter/40',
  'bg-sky/50',
] as const;

export default function Milestones() {
  const { t } = useLang();
  const prefersReducedMotion = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});

  const markLoaded = useCallback((month: number) => {
    setLoadedMap((prev) => (prev[month] ? prev : { ...prev, [month]: true }));
  }, []);

  const handleScroll = useCallback(() => {
    const container = scrollerRef.current;
    if (!container) return;

    if (!hasScrolled && container.scrollLeft > 8) {
      setHasScrolled(true);
    }

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const cardCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(containerCenter - cardCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, [hasScrolled]);

  const scrollToCard = (index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;
    setHasScrolled(true);
    card.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  return (
    <Section
      id="milestones"
      ariaLabel="Milestones"
      bgImage={bgMilestones}
      topBlendColor="#E2F1FA"
      bottomBlendColor="#EBF5FC"
      contentClassName="justify-center gap-6"
    >
      <div className="text-center space-y-2">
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
            {t(INVITE.milestonesTitle)}
          </h2>
        </div>

        {/* Swipe hint */}
        <motion.div
          animate={{ opacity: hasScrolled ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          aria-hidden={hasScrolled}
          className="flex items-center justify-center gap-2 text-[18px] font-script font-semibold text-honey"
        >
          <span>{t(INVITE.milestonesSwipeHint)}</span>
          <motion.span
            animate={prefersReducedMotion || hasScrolled ? { x: 0 } : { x: [0, 12] }}
            transition={
              prefersReducedMotion || hasScrolled
                ? { duration: 0 }
                : {
                    duration: 1.1,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }
            }
            className="inline-flex"
          >
            <Hand className="h-5 w-5" aria-hidden="true" />
          </motion.span>
        </motion.div>
      </div>

      {/* Horizontal scroll-snap carousel */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[11%] py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {INVITE.milestones.map((milestone, index) => {
          const isActive = index === activeIndex;
          const chipColor = CHIP_COLORS[index % CHIP_COLORS.length] ?? 'bg-peach';
          const placeholderBg =
            PASTEL_PLACEHOLDERS[index % PASTEL_PLACEHOLDERS.length] ?? 'bg-sky/50';
          const baseRotate = index % 2 === 0 ? -2 : 2;
          const targetScale = prefersReducedMotion ? 1 : isActive ? 1 : 0.94;
          const isLoaded = Boolean(loadedMap[milestone.month]);

          return (
            <div
              key={milestone.month}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="w-[78%] shrink-0 snap-center"
            >
              <motion.article
                initial={
                  prefersReducedMotion ? false : { opacity: 0, x: 30 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                animate={{
                  scale: targetScale,
                  rotate: baseRotate,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        opacity: { duration: 0.45, delay: Math.min(index, 3) * 0.08 },
                        x: { duration: 0.45, delay: Math.min(index, 3) * 0.08 },
                        scale: { duration: 0.25, ease: 'easeOut' },
                      }
                }
                className="flex flex-col items-center gap-3 rounded-[28px] border-[6px] border-cloud bg-cloud p-2.5 shadow-[0_10px_28px_rgba(51,70,107,0.12)]"
              >
                <div
                  className={`relative aspect-[4/5] w-full overflow-hidden rounded-[20px] ${placeholderBg}`}
                >
                  {!isLoaded && (
                    <motion.div
                      aria-hidden="true"
                      initial={prefersReducedMotion ? false : { opacity: 0.45 }}
                      animate={
                        prefersReducedMotion ? { opacity: 0.7 } : { opacity: [0.45, 0.85] }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              duration: 1.4,
                              ease: 'easeInOut',
                              repeat: Infinity,
                              repeatType: 'reverse',
                            }
                      }
                      className={`absolute inset-0 ${placeholderBg}`}
                    />
                  )}
                  <img
                    src={milestone.photo}
                    alt={t(milestone.label)}
                    width={320}
                    height={400}
                    loading="lazy"
                    onLoad={() => markLoaded(milestone.month)}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.closest('.snap-center')?.setAttribute('hidden', '');
                    }}
                    className={`relative z-10 h-full w-full object-cover transition-opacity duration-300 ${
                      isLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>

                <span
                  className={`inline-flex items-center justify-center rounded-full px-4 py-1 font-display text-[18px] font-semibold text-navy shadow-sm ${chipColor}`}
                >
                  {t(milestone.label)}
                </span>
              </motion.article>
            </div>
          );
        })}
      </div>

      {/* 12 Pagination dots */}
      <div
        role="tablist"
        aria-label="Milestone slides"
        className="flex items-center justify-center gap-1.5 pt-1"
      >
        {INVITE.milestones.map((milestone, index) => {
          const isCurrent = index === activeIndex;
          return (
            <button
              key={milestone.month}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={t(milestone.label)}
              onClick={() => scrollToCard(index)}
              className={`h-2 rounded-full transition-all duration-200 ${
                isCurrent ? 'w-6 bg-navy' : 'w-2 bg-navy/25 hover:bg-navy/45'
              }`}
            />
          );
        })}
      </div>
    </Section>
  );
}
