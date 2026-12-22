import { motion } from 'framer-motion';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Section } from './Section';
import { CloudCard } from './CloudCard';
import bgFamily from '../assets/bg-moon-meadow.jpg';
import foilStar from '../assets/ornaments/foil-star.png';
import bearPeek from '../assets/bear-peek.png';
import goldMoon from '../assets/gold-moon.png';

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
      <motion.img
        src={goldMoon}
        alt=""
        aria-hidden="true"
        width={56}
        height={56}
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
        className="pointer-events-none absolute top-6 left-8 h-14 w-14 select-none opacity-85"
      />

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
        <img
          src={bearPeek}
          alt=""
          aria-hidden="true"
          width={84}
          height={72}
          className="pointer-events-none absolute -top-[34px] right-16 z-0 w-[84px] select-none"
        />

        <CloudCard ribbon className="relative z-10 space-y-5 text-center">
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#C9A24B]/70" />
            <h2 className="text-[12px] font-bold uppercase tracking-[0.34em] text-honey">
              {t(INVITE.familyTitle)}
            </h2>
            <span aria-hidden="true" className="h-px w-8 bg-[#C9A24B]/70" />
          </div>

          <div className="space-y-3 font-sans text-[18px] leading-[1.7] text-navy/85 [text-wrap:balance]">
            {INVITE.familyMessageLines.map((line, index) => (
              <motion.p
                key={index}
                className={
                  index === 0
                    ? 'font-display text-[28px] font-bold leading-tight text-navy'
                    : ''
                }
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

          <div aria-hidden="true" className="flex items-center justify-center gap-3 py-1">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C9A24B]" />
            <img
              src={foilStar}
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] select-none"
            />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C9A24B]" />
          </div>

          <div className="space-y-1.5 pt-1">
            <p className="text-[12px] font-bold uppercase tracking-[0.3em] text-honey/80">
              {t(INVITE.familyFrom)}
            </p>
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
