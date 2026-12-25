import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { FloatingHearts } from './FloatingHearts';

interface WelcomeScreenProps {
  config: BirthdayConfig;
  onStartAudio?: () => void;
  onOpen: () => void;
}

export function WelcomeScreen({ config, onStartAudio, onOpen }: WelcomeScreenProps) {
  const [opening, setOpening] = useState(false);

  const stars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        top: `${(i * 29 + 7) % 94}%`,
        left: `${(i * 43 + 11) % 96}%`,
        size: 1.5 + (i % 3),
        dur: `${3 + (i % 4)}s`,
        delay: `${-((i * 0.7) % 4)}s`,
      })),
    [],
  );

  const handleOpenClick = () => {
    if (opening) return;
    setOpening(true);
    // Start audio synchronously inside the user's tap gesture for iOS Safari / Android Chrome
    onStartAudio?.();
    window.setTimeout(() => {
      onOpen();
    }, 1150);
  };

  return (
    <motion.section
      key="welcome-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.85, ease: ROMANTIC_EASE },
      }}
      className="twilight-bg safe-top safe-bottom relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-4 py-10 text-center sm:min-h-dvh sm:px-6 sm:py-12"
      aria-label="Welcome surprise"
    >
      {/* Drifting Romantic Bokeh Orbs */}
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute top-[12%] left-[8%] h-44 w-44 rounded-full bg-rose/22 blur-[70px] sm:h-64 sm:w-64"
        style={{ ['--bokeh-dur' as string]: '13s' }}
      />
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute right-[6%] bottom-[14%] h-48 w-48 rounded-full bg-lavender/20 blur-[80px] sm:h-72 sm:w-72"
        style={{ ['--bokeh-dur' as string]: '15s', ['--bokeh-delay' as string]: '-5s' }}
      />
      {/* Twinkling Star Field */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="star-field-dot animate-twinkle"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              ['--twinkle-dur' as string]: s.dur,
              ['--twinkle-delay' as string]: s.delay,
            }}
          />
        ))}
      </div>

      {/* Soft Aura Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/20 blur-[110px] sm:h-[560px] sm:w-[560px]"
      />

      <FloatingHearts variant="dark" density="normal" />

      {/* Main Centered Experience */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: ROMANTIC_EASE }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-blush/25 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-[0.22em] text-blush/90 uppercase backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          For {config.herName}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: ROMANTIC_EASE }}
          className="glow-title text-balance font-serif text-[2.2rem] leading-[1.12] font-medium text-cream sm:text-5xl md:text-6xl"
        >
          {config.welcome.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4, ease: ROMANTIC_EASE }}
          className="mt-3 max-w-md text-[13.5px] leading-relaxed text-blush-soft/85 sm:text-base"
        >
          {config.welcome.subtitle}
        </motion.p>

        {/* Luxury Interactive Wax-Sealed Envelope (fluid for 320px–430px+ phones) */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.55, ease: ROMANTIC_EASE }}
          className="perspective-1200 relative mt-9 mb-8 sm:mt-12 sm:mb-10"
        >
          {/* Ambient Glow under Envelope */}
          <div
            aria-hidden="true"
            className={`absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-rose/28 via-gold/18 to-lavender/24 blur-2xl transition-opacity duration-700 ${
              opening ? 'opacity-100' : 'opacity-75'
            }`}
          />

          <button
            type="button"
            onClick={handleOpenClick}
            aria-label="Open your birthday surprise envelope"
            className="group relative block aspect-[11/7] w-[min(86vw,356px)] cursor-pointer rounded-2xl text-left transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-offset-8"
          >
            {/* Envelope Back Body */}
            <div
              className="absolute inset-0 overflow-hidden rounded-2xl border border-gold/30 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.75)]"
              style={{
                background: 'linear-gradient(155deg, #f7e4da 0%, #ecd0d2 55%, #e2bcc8 100%)',
              }}
            />

            {/* Rising Inner Card */}
            <motion.div
              animate={
                opening
                  ? { y: -74, scale: 1.02, opacity: 1 }
                  : { y: 0, scale: 0.96, opacity: 0.95 }
              }
              transition={{
                duration: 0.85,
                delay: opening ? 0.25 : 0,
                ease: ROMANTIC_EASE,
              }}
              className="letter-paper absolute inset-x-4 top-4 bottom-4 flex flex-col items-center justify-center rounded-xl px-5 text-center"
            >
              <span className="font-display text-3xl text-rose-deep sm:text-4xl">
                Happy Birthday
              </span>
              <span className="mt-1 font-serif text-sm italic text-ink-muted">
                With all my love, {config.myName}
              </span>
            </motion.div>

            {/* Envelope Pocket Left, Right, Bottom */}
            <div
              aria-hidden="true"
              className="envelope-pocket-left pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, #f9ece6 0%, #edd5d8 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="envelope-pocket-right pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                background: 'linear-gradient(225deg, #f5e2de 0%, #e6c6cf 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="envelope-pocket-bottom pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                background: 'linear-gradient(180deg, #fceee9 0%, #ecccd3 100%)',
                boxShadow: 'inset 0 2px 10px rgba(143, 34, 64, 0.08)',
              }}
            />

            {/* Envelope Top Flap */}
            <motion.div
              aria-hidden="true"
              animate={opening ? { rotateX: 175 } : { rotateX: 0 }}
              transition={{ duration: 0.72, ease: ROMANTIC_EASE }}
              style={{
                transformOrigin: 'top center',
                background: 'linear-gradient(180deg, #fcf1ec 0%, #e9c9d1 100%)',
              }}
              className="envelope-flap-clip pointer-events-none absolute inset-0 z-10 rounded-t-2xl border-t border-gold/40 drop-shadow-[0_10px_14px_rgba(74,22,42,0.18)]"
            />

            {/* Wax Seal Heart */}
            <motion.div
              aria-hidden="true"
              animate={
                opening
                  ? { scale: 1.35, opacity: 0, y: -10 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.4, ease: ROMANTIC_EASE }}
              className="wax-seal wax-seal-pulse absolute top-[57%] left-1/2 z-20 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-blush/35 transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
            >
              <Heart className="h-5 w-5 fill-blush-soft text-blush-soft sm:h-7 sm:w-7" />
            </motion.div>
          </button>
        </motion.div>

        {/* Primary Action Button */}
        <motion.button
          type="button"
          onClick={handleOpenClick}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.72, ease: ROMANTIC_EASE }}
          disabled={opening}
          className="group relative inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-blush/45 bg-gradient-to-r from-rose-deep via-rose to-[#d75e80] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_16px_40px_-10px_rgba(199,65,102,0.68)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-10px_rgba(232,146,170,0.75)] active:translate-y-0 active:scale-[0.98] disabled:cursor-default disabled:opacity-80 sm:px-9 sm:py-4 sm:text-base"
        >
          <span className="relative z-10">{config.welcome.buttonLabel}</span>
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-4 max-w-xs text-xs leading-relaxed tracking-wide text-blush-soft/80"
        >
          Gentle music begins when you open it — and you can tap anywhere for floating hearts.
        </motion.p>
      </div>
    </motion.section>
  );
}
