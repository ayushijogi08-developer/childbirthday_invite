import { motion } from 'framer-motion';
import { INVITE } from '../data/invite';
import { useLang } from '../context/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import fallbackPhoto from '../assets/bear-birthday.jpg';
import numberOne from '../assets/gold-one-balloon.png';
import cloudBase from '../assets/cloud-base.png';
import sparkle from '../assets/sparkle-yellow.png';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroPortrait() {
  const { t } = useLang();
  const reduce = useReducedMotion();

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  return (
    <div className="relative mx-auto mb-5 aspect-[4/5] h-[min(320px,40svh)] shrink-0">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(255,233,168,0.75),transparent_65%)]"
        animate={reduce ? { opacity: 0.85 } : { opacity: [0.65, 1] }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 3.5, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }
        }
      />

      <motion.div {...enter(0.2)} className="absolute inset-0">
        <div className="h-full w-full rounded-t-full rounded-b-3xl bg-[linear-gradient(145deg,#F6E3A1_0%,#C9A24B_45%,#F3D98B_70%,#B8862E_100%)] p-[5px] shadow-[0_18px_40px_rgba(51,70,107,0.22)]">
          <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-[20px] border-[5px] border-[#FFFDF8] bg-[#FFFDF8]">
            <img
              src={INVITE.heroPhoto}
              alt={t(INVITE.childName)}
              width={240}
              height={300}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = fallbackPhoto;
              }}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-t-full rounded-b-2xl border border-[#C9A24B]/50"
            />
          </div>
        </div>
      </motion.div>

      <motion.div {...enter(0.5)} className="absolute inset-x-0 -bottom-7 z-10 flex justify-center">
        <img src={cloudBase} alt="" aria-hidden="true" width={300} height={120} className="w-[150%] max-w-none select-none" />
      </motion.div>

      <motion.div {...enter(0.6)} className="absolute -right-9 -top-5 z-20 w-[76px]">
        <motion.img
          src={numberOne}
          alt=""
          aria-hidden="true"
          width={76}
          height={110}
          className="h-auto w-full select-none"
          animate={reduce ? { y: 0 } : { y: [0, -8] }}
          transition={reduce ? { duration: 0 } : { duration: 4.5, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
        />
      </motion.div>

      <motion.img
        src={sparkle}
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        className="absolute -left-7 top-10 w-5 select-none"
        animate={reduce ? { opacity: 0.9 } : { opacity: [0.35, 1] }}
        transition={reduce ? { duration: 0 } : { duration: 2.2, repeat: Infinity, repeatType: 'reverse' }}
      />
      <motion.img
        src={sparkle}
        alt=""
        aria-hidden="true"
        width={16}
        height={16}
        className="absolute -right-6 bottom-28 w-4 select-none"
        animate={reduce ? { opacity: 0.9 } : { opacity: [1, 0.35] }}
        transition={reduce ? { duration: 0 } : { duration: 2.8, repeat: Infinity, repeatType: 'reverse' }}
      />
    </div>
  );
}
