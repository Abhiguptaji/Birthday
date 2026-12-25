import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { FloatingHearts } from './FloatingHearts';
import { RomanticDivider } from './RomanticDivider';

interface FinalSurpriseProps {
  config: BirthdayConfig;
  onCelebrate: () => void;
  onReplay: () => void;
  reducedMotion?: boolean;
}

/**
 * 7-step cinematic finale sequence triggered automatically when scrolled into view:
 * 1. Slowly dim background
 * 2. Fade in small glowing stars
 * 3. Float heart particles upward
 * 4. Reveal personal birthday message
 * 5. Display large elegant "I Love You"
 * 6. Trigger grand confetti burst
 * 7. Reveal final birthday wish + replay option
 */
export function FinalSurprise({
  config,
  onCelebrate,
  onReplay,
  reducedMotion = false,
}: FinalSurpriseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState(0);
  const celebratedRef = useRef(false);

  const stars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        top: `${(i * 23 + 7) % 94}%`,
        left: `${(i * 37 + 5) % 96}%`,
        size: 1.5 + (i % 3),
        dur: `${2.8 + (i % 4)}s`,
        delay: `${-((i * 0.5) % 4)}s`,
      })),
    [],
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          if (phase === 0) setPhase(reducedMotion ? 7 : 1);
          obs.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [phase, reducedMotion]);

  useEffect(() => {
    if (phase === 0 || phase >= 7 || reducedMotion) return;

    const delays: Record<number, number> = {
      1: 500,  // dim background
      2: 600,  // stars fade in
      3: 550,  // hearts appear
      4: 950,  // message reveals
      5: 700,  // "I Love You" glows in
      6: 800,  // confetti fires
    };

    const timer = window.setTimeout(() => {
      setPhase((p) => p + 1);
    }, delays[phase] ?? 600);

    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion]);

  // Fire confetti side-effect cleanly outside state updater
  useEffect(() => {
    if (phase >= 6 && !celebratedRef.current) {
      celebratedRef.current = true;
      onCelebrate();
    }
  }, [phase, onCelebrate]);

  const showDim = phase >= 1;
  const showStars = phase >= 2;
  const showHearts = phase >= 3;
  const showMessage = phase >= 4;
  const showILoveYou = phase >= 5;
  const showWish = phase >= 7;

  return (
    <section
      ref={sectionRef}
      id="final"
      className="section-pad relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#1b0c1a] px-4 text-center sm:min-h-dvh sm:px-8 sm:py-32"
    >
      {/* Step 1: Slowly Dim the Background to Deep Starlit Velvet */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: showDim ? 1 : 0 }}
        transition={{ duration: 1.5, ease: ROMANTIC_EASE }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_45%,#36132b_0%,#140713_65%,#090309_100%)]"
      />

      {/* Step 2: Fade in Small Glowing Stars */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: showStars ? 1 : 0 }}
        transition={{ duration: 1.4, ease: ROMANTIC_EASE }}
        className="pointer-events-none absolute inset-0"
      >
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
      </motion.div>

      {/* Step 3: Floating Heart Particles */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showHearts ? 1 : 0 }}
        transition={{ duration: 1.2, ease: ROMANTIC_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <FloatingHearts variant="dark" density="normal" />
      </motion.div>

      {/* Soft Luminous Rose Aura behind Finale */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] transition-all duration-1000 ${
          showILoveYou ? 'bg-rose/35 scale-110 opacity-100' : 'bg-rose/18 scale-95 opacity-60'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: showStars ? 1 : 0, y: showStars ? 0 : 12 }}
          transition={{ duration: 0.75, ease: ROMANTIC_EASE }}
          className="inline-flex max-w-full items-center gap-2 rounded-full border border-blush/30 bg-white/8 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-blush uppercase backdrop-blur-md sm:text-xs sm:tracking-[0.2em]"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span>{config.finalSurprise.eyebrow}</span>
        </motion.span>

        <RomanticDivider variant="dark" className="mt-6" />

        {/* Step 4: Reveal Personal Birthday Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showMessage ? 1 : 0, y: showMessage ? 0 : 20 }}
          transition={{ duration: 1.0, ease: ROMANTIC_EASE }}
          className="mt-7 space-y-4 font-serif text-[1.42rem] leading-relaxed font-normal text-cream sm:space-y-5 sm:text-3xl md:text-4xl"
        >
          {config.finalSurprise.openingLines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </motion.div>

        {/* Step 5: Display Large Elegant "I Love You" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 18 }}
          animate={{
            opacity: showILoveYou ? 1 : 0,
            scale: showILoveYou ? 1 : 0.88,
            y: showILoveYou ? 0 : 18,
          }}
          transition={{ duration: 1.15, ease: ROMANTIC_EASE }}
          className="mt-10 flex flex-col items-center"
        >
          <div className="relative mb-5 flex h-24 w-24 items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-rose/45 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full border border-dashed border-gold/30"
            />
            <div className="animate-heart-pulse relative flex h-20 w-20 items-center justify-center rounded-full border border-blush/45 bg-gradient-to-br from-rose/45 to-gold/25 shadow-[0_0_52px_rgba(244,165,189,0.52)]">
              <Heart
                className="h-10 w-10 fill-[#ff85a7] text-[#ffd6e3] drop-shadow-[0_0_14px_rgba(255,133,167,0.8)]"
                aria-hidden="true"
              />
            </div>
          </div>

          <h2 className="gold-shimmer-text font-display text-[3.6rem] leading-[1.08] sm:text-7xl md:text-8xl">
            {config.finalSurprise.loveStatement.split(/(❤️)/g).map((part, i) =>
              part === '❤️' ? (
                <span key={i} className="emoji-crisp" aria-hidden="true">
                  ❤️
                </span>
              ) : (
                <span key={i}>{part}</span>
              ),
            )}
          </h2>
        </motion.div>

        {/* Step 7: Final Birthday Wish & Replay Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: showWish ? 1 : 0, y: showWish ? 0 : 16 }}
          transition={{ duration: 0.9, ease: ROMANTIC_EASE }}
          className="mt-8 flex flex-col items-center"
        >
          <p className="max-w-lg text-sm leading-relaxed text-blush-soft/90 sm:text-base">
            {config.finalSurprise.finalWish}
          </p>
          <p className="mt-4 font-script text-3xl text-gold sm:text-4xl">
            Always yours, {config.myName}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onCelebrate}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-blush/35 bg-white/10 px-5 py-2.5 text-xs font-medium tracking-wide text-blush-soft transition hover:bg-white/18"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              More Confetti
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-gold/45 bg-gradient-to-r from-rose-deep to-rose px-6 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md transition hover:-translate-y-0.5"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {config.finalSurprise.replayLabel}
            </button>
          </div>
        </motion.div>

        <footer className="mt-16 text-xs tracking-wide text-blush/50">
          Crafted with love for {config.herName} · Happy Birthday
        </footer>
      </div>
    </section>
  );
}
