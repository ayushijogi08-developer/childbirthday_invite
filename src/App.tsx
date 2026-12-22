import { lazy, Suspense, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { LangProvider } from './context/LangContext';
import { INVITE } from './data/invite';
import { useAudio } from './hooks/useAudio';
import { Preloader } from './components/Preloader';
import { Cover } from './components/Cover';
import { Hero } from './components/Hero';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { AudioToggle } from './components/AudioToggle';
import { SectionPlaceholder } from './components/SectionPlaceholder';
import paperGrain from './assets/ornaments/paper-grain.webp';
import cloud1 from './assets/cloud-1.png';
import cloud2 from './assets/cloud-2.png';
import cloud3 from './assets/cloud-3.png';

const Family = lazy(() => import('./components/Family'));
const DateReveal = lazy(() => import('./components/DateReveal'));
const Milestones = lazy(() => import('./components/Milestones'));
const Events = lazy(() => import('./components/Events'));
const Closing = lazy(() => import('./components/Closing'));

function AppContent() {
  const { isMuted, toggle, unlock, playWithFade } = useAudio(INVITE.audioSrc);
  const [showCover, setShowCover] = useState(true);
  const [heroVisible, setHeroVisible] = useState(false);

  return (
    <>
      <Preloader />
      <LanguageSwitcher />
      <AudioToggle isMuted={isMuted} onToggle={toggle} />
      {showCover && (
        <Cover
          onUnlockAudio={unlock}
          onStartAudio={() => {
            void playWithFade(0.5, 1500);
          }}
          onFadeStart={() => {
            window.scrollTo(0, 0);
            setHeroVisible(true);
          }}
          onComplete={() => setShowCover(false)}
        />
      )}
      <div
        style={{
          background:
            'linear-gradient(180deg, #CFE8F7 0%, #E7F4FC 52%, #F9F2E7 100%)',
        }}
        className="relative min-h-[100svh] w-full flex justify-center md:py-8 md:px-4 overflow-x-hidden"
      >
        {/* Static desktop clouds behind the 430px phone frame */}
        <img
          src={cloud1}
          alt=""
          aria-hidden="true"
          width={220}
          height={146}
          className="hidden md:block pointer-events-none fixed top-14 left-[6%] w-52 opacity-75 select-none"
        />
        <img
          src={cloud2}
          alt=""
          aria-hidden="true"
          width={200}
          height={134}
          className="hidden md:block pointer-events-none fixed top-36 right-[6%] w-48 opacity-75 select-none"
        />
        <img
          src={cloud3}
          alt=""
          aria-hidden="true"
          width={180}
          height={120}
          className="hidden md:block pointer-events-none fixed bottom-20 left-[10%] w-44 opacity-65 select-none"
        />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: heroVisible ? 1 : 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-[430px] min-h-[100svh] bg-cloud overflow-hidden md:rounded-[40px] md:border-[6px] md:border-[#FFE9A8] md:shadow-[0_24px_60px_rgba(51,70,107,0.18)]"
        >
          {/* Fixed paper-grain overlay inside the 430px column */}
          <div
            aria-hidden="true"
            style={{
              backgroundImage: `url(${paperGrain})`,
              backgroundRepeat: 'repeat',
              backgroundSize: '256px 256px',
            }}
            className="pointer-events-none fixed inset-y-0 left-1/2 z-[5] w-full max-w-[430px] -translate-x-1/2 opacity-[0.06] md:rounded-[32px]"
          />

          {heroVisible ? <Hero /> : <div className="min-h-[100svh]" />}
          <Suspense fallback={<SectionPlaceholder />}>
            <Family />
          </Suspense>
          <Suspense fallback={<SectionPlaceholder />}>
            <DateReveal />
          </Suspense>
          <Suspense fallback={<SectionPlaceholder />}>
            <Milestones />
          </Suspense>
          <Suspense fallback={<SectionPlaceholder />}>
            <Events />
          </Suspense>
          <Suspense fallback={<SectionPlaceholder />}>
            <Closing />
          </Suspense>
        </motion.main>
      </div>
    </>
  );
}

export function App() {
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <AppContent />
      </MotionConfig>
    </LangProvider>
  );
}

export default App;
