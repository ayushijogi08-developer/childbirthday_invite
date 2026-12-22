import { motion } from 'framer-motion';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from './Section';
import { CloudCard } from './CloudCard';
import { WaveDivider } from './WaveDivider';
import bgFamily from '../assets/bg-moon-meadow.jpg';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Family() {
  const { t } = useLang();
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="family"
      ariaLabel="Family message"
      bgImage={bgFamily}
      topBlendColor="#F3F5E8"
      bottomBlendColor="#D6ECFA"
      className="!min-h-[82svh]"
      contentClassName="items-center justify-center relative"
    >
      {/* Slow-rotating crescent moon accent in sky */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        animate={prefersReducedMotion ? { rotate: 0 } : { rotate: [-3, 3] }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 8,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'reverse',
              }
        }
        className="pointer-events-none absolute top-10 right-8 h-14 w-14 opacity-80 drop-shadow-sm"
      >
        <path
          d="M42 10A22 22 0 1 0 54 44A18 18 0 1 1 42 10Z"
          fill="#FFE9A8"
          stroke="#8B5E3C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </motion.svg>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.7, ease: EASE_OUT }
        }
        className="relative w-full"
      >
        <CloudCard ribbon className="space-y-5 text-center">
          <h2 className="font-display text-[32px] sm:text-[36px] font-bold leading-tight text-navy">
            {t(INVITE.familyTitle)}
          </h2>

          <div className="space-y-1.5 font-sans text-[20px] leading-[1.6] text-navy">
            {INVITE.familyMessageLines.map((line, index) => (
              <motion.p
                key={index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.5,
                        ease: EASE_OUT,
                        delay: 0.25 + index * 0.12,
                      }
                }
              >
                {t(line)}
              </motion.p>
            ))}
          </div>

          <WaveDivider className="my-2 bg-transparent" />

          <div className="space-y-1.5 pt-1">
            <p className="font-display text-[22px] font-semibold leading-snug text-navy">
              {t(INVITE.parents)}
            </p>
            <p className="text-[18px] font-medium leading-snug text-navy/80">
              {t(INVITE.grandparents)}
            </p>
          </div>
        </CloudCard>
      </motion.div>
    </Section>
  );
}
