import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { birthdayConfig } from './config/birthdayConfig';
import { ROMANTIC_EASE } from './animations/variants';
import { LoadingScreen } from './components/LoadingScreen';
import { ConfettiEffect } from './components/ConfettiEffect';
import { TapHearts } from './components/TapHearts';
import { MusicPlayer } from './components/MusicPlayer';
import { NavigationDots, type SectionLink } from './components/NavigationDots';
import { PasscodeLock } from './components/PasscodeLock';
import { WelcomeScreen } from './components/WelcomeScreen';
import { BirthdayHero } from './components/BirthdayHero';
import { OurStory } from './components/OurStory';
import { MemoryGallery } from './components/MemoryGallery';
import { LoveReasons } from './components/LoveReasons';
import { LoveLetter } from './components/LoveLetter';
import { BirthdayCake } from './components/BirthdayCake';
import { HiddenGift } from './components/HiddenGift';
import { FinalSurprise } from './components/FinalSurprise';

const SECTION_LINKS: SectionLink[] = [
  { id: 'hero', label: 'Birthday' },
  { id: 'story', label: 'Our Story' },
  { id: 'memories', label: 'Scrapbook' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'letter', label: 'Love Letter' },
  { id: 'cake', label: 'Make a Wish' },
  { id: 'gift', label: 'Hidden Gift' },
  { id: 'final', label: 'Finale' },
];

export function App() {
  const [loading, setLoading] = useState(true);
  const [unlocked, setUnlocked] = useState(!birthdayConfig.passcode.enabled);
  const [entered, setEntered] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [confettiClearSignal, setConfettiClearSignal] = useState(0);
  const [confettiIntensity, setConfettiIntensity] = useState<
    'soft' | 'celebration' | 'grand'
  >('celebration');
  const [replayKey, setReplayKey] = useState(0);

  // Sync customizable palette variables from birthdayConfig.ts
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', birthdayConfig.colors.primary);
    root.style.setProperty('--theme-rose-deep', birthdayConfig.colors.roseDeep);
    root.style.setProperty('--theme-blush', birthdayConfig.colors.blush);
    root.style.setProperty('--theme-lavender', birthdayConfig.colors.lavender);
    root.style.setProperty('--theme-cream', birthdayConfig.colors.cream);
    root.style.setProperty('--theme-gold', birthdayConfig.colors.gold);
  }, []);

  // Respect OS reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setPrefersReducedMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  // Brief dreamy loading screen
  useEffect(() => {
    const duration = prefersReducedMotion ? 120 : 850;
    const timer = window.setTimeout(() => setLoading(false), duration);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const effectiveReducedMotion = prefersReducedMotion || motionPaused;
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const fireConfetti = useMemo(
    () => (intensity: 'soft' | 'celebration' | 'grand') => {
      setConfettiIntensity(intensity);
      setConfettiTrigger((c) => c + 1);
    },
    [],
  );

  const handleUnlockPasscode = () => {
    fireConfetti('soft');
    setUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStartAudio = () => {
    if (birthdayConfig.music.enabled) {
      window.dispatchEvent(new Event('birthday-play-audio'));
      setMusicPlaying(true);
    }
  };

  const handleOpenSurprise = () => {
    fireConfetti('soft');
    setEntered(true);
    // Ensure music is enabled after her interaction
    if (birthdayConfig.music.enabled) {
      setMusicPlaying(true);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: effectiveReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleReplay = () => {
    setConfettiClearSignal((s) => s + 1);
    setEntered(false);
    setUnlocked(!birthdayConfig.passcode.enabled);
    setReplayKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className={effectiveReducedMotion ? 'motion-paused' : 'motion-active'}>
        <LoadingScreen visible={loading} />

        {/* Delicate Rose-Gold Reading Progress Line */}
        {entered && !loading && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: effectiveReducedMotion ? scrollYProgress : smoothProgress }}
            className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-rose via-blush to-gold"
          />
        )}

        <TapHearts disabled={effectiveReducedMotion || loading} />

        <ConfettiEffect
          trigger={confettiTrigger}
          clearSignal={confettiClearSignal}
          intensity={confettiIntensity}
          originY={confettiIntensity === 'grand' ? 0.52 : 0.48}
          reducedMotion={effectiveReducedMotion}
        />

        <MusicPlayer
          config={birthdayConfig.music}
          isPlaying={musicPlaying}
          onTogglePlay={() => setMusicPlaying((p) => !p)}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((p) => !p)}
          visible={entered && !loading}
        />

        <NavigationDots sections={SECTION_LINKS} visible={entered && !loading} />

        <main className="relative min-h-dvh w-full">
          <AnimatePresence mode="wait">
            {!unlocked ? (
              <PasscodeLock
                key={`passcode-${replayKey}`}
                config={birthdayConfig}
                onUnlock={handleUnlockPasscode}
              />
            ) : !entered ? (
              <WelcomeScreen
                key={`welcome-${replayKey}`}
                config={birthdayConfig}
                onStartAudio={handleStartAudio}
                onOpen={handleOpenSurprise}
              />
            ) : (
              <motion.div
                key={`story-${replayKey}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.75, ease: ROMANTIC_EASE }}
                className="w-full"
              >
                <BirthdayHero
                  config={birthdayConfig}
                  onContinue={() => handleScrollTo('story')}
                />

                <OurStory config={birthdayConfig} />

                <MemoryGallery config={birthdayConfig} />

                <LoveReasons config={birthdayConfig} />

                <LoveLetter
                  config={birthdayConfig}
                  reducedMotion={effectiveReducedMotion}
                />

                <BirthdayCake
                  config={birthdayConfig}
                  onWishMade={() => fireConfetti('celebration')}
                  onContinue={() => handleScrollTo('gift')}
                />

                <HiddenGift
                  config={birthdayConfig}
                  onGiftOpened={() => fireConfetti('celebration')}
                  onContinue={() => handleScrollTo('final')}
                />

                <FinalSurprise
                  config={birthdayConfig}
                  onCelebrate={() => fireConfetti('grand')}
                  onReplay={handleReplay}
                  reducedMotion={effectiveReducedMotion}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
