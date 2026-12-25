import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Flame, RotateCcw, Sparkles } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { FloatingHearts } from './FloatingHearts';
import { RomanticDivider } from './RomanticDivider';

interface BirthdayCakeProps {
  config: BirthdayConfig;
  onWishMade: () => void;
  onContinue: () => void;
}

const CANDLES = [
  { id: 1, left: '22%', height: 64, color: '#f7d8e4', dur: '1.15s', delay: '0s' },
  { id: 2, left: '36%', height: 74, color: '#fdf0e6', dur: '1.35s', delay: '0.2s' },
  { id: 3, left: '50%', height: 82, color: '#f2cde0', dur: '1.2s', delay: '0.4s' },
  { id: 4, left: '64%', height: 72, color: '#e6d5f3', dur: '1.4s', delay: '0.1s' },
  { id: 5, left: '78%', height: 62, color: '#fae0e8', dur: '1.25s', delay: '0.3s' },
];

export function BirthdayCake({
  config,
  onWishMade,
  onContinue,
}: BirthdayCakeProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [justExtinguished, setJustExtinguished] = useState(false);

  const handleMakeWish = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setJustExtinguished(true);
    onWishMade();
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setJustExtinguished(false);
  };

  return (
    <section
      id="cake"
      className="twilight-bg section-pad relative overflow-hidden px-4 sm:px-8 sm:py-32"
    >
      {/* Dynamic Warm Candlelight Ambient Halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-all duration-1000 ${
          candlesLit
            ? 'bg-gradient-to-t from-rose/30 via-[#ffb870]/25 to-gold/18 opacity-100'
            : 'bg-gradient-to-t from-lavender/28 via-blush/22 to-gold/20 opacity-85'
        }`}
      />

      <FloatingHearts variant="dark" density="subtle" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.span
            custom={0.04}
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/6 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold uppercase backdrop-blur-sm"
          >
            <Flame className="h-3.5 w-3.5 text-[#ffd27d]" aria-hidden="true" />
            {config.cake.eyebrow}
          </motion.span>

          <motion.h2
            custom={0.12}
            variants={fadeUpVariant}
            className="glow-title mt-5 font-serif text-[2.25rem] leading-tight font-medium text-cream sm:text-5xl md:text-6xl"
          >
            {config.cake.title}
          </motion.h2>

          <RomanticDivider variant="dark" className="mt-4" />

          <motion.p
            custom={0.22}
            variants={fadeUpVariant}
            className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-blush-soft/80 sm:text-base"
          >
            {config.cake.subtitle}
          </motion.p>
        </motion.div>

        {/* Interactive Cake Stage */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={defaultViewport}
          transition={{ duration: 0.9, ease: ROMANTIC_EASE }}
          className="relative mx-auto mt-14 flex max-w-md flex-col items-center justify-end pt-20 pb-4 sm:mt-16"
        >
          {/* Sparkle Burst Ring on Wish */}
          <AnimatePresence>
            {!candlesLit && (
              <motion.div
                key="wish-halo"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 0.95, 0.35], scale: [0.6, 1.25, 1.1] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease: ROMANTIC_EASE }}
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full border border-gold/45 bg-[radial-gradient(circle,rgba(255,227,168,0.22),transparent_68%)]"
              />
            )}
          </AnimatePresence>

          {/* 5 Realistic Glowing Candles (fluid widths for 320px–430px+ phones) */}
          <div className="relative z-20 flex h-24 w-[min(62vw,248px)] items-end justify-between">
            {CANDLES.map((candle) => (
              <div
                key={candle.id}
                className="relative flex flex-col items-center"
                style={{ width: '16px' }}
              >
                {/* Warm Halo + Animated Flame */}
                <div className="relative h-12 w-10">
                  {candlesLit && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,212,128,0.68)_0%,rgba(255,140,105,0.22)_45%,transparent_72%)] blur-[2px]"
                      />
                      <span
                        aria-hidden="true"
                        className="animate-candle absolute bottom-0 left-1/2 block h-8 w-4 -translate-x-1/2 rounded-[50%_50%_50%_50%/66%_66%_34%_34%]"
                        style={{
                          background:
                            'radial-gradient(ellipse at 50% 72%, #fffce8 0%, #ffd36e 48%, #ff7c5c 95%)',
                          boxShadow: '0 0 18px rgba(255, 198, 92, 0.85)',
                          ['--flame-dur' as string]: candle.dur,
                          ['--flame-delay' as string]: candle.delay,
                        }}
                      />
                    </>
                  )}

                  {/* Rising Smoke Wisp after Extinguishing */}
                  {!candlesLit && justExtinguished && (
                    <span
                      aria-hidden="true"
                      className="smoke-puff absolute bottom-1 left-1/2 h-6 w-3 rounded-full bg-blush-soft/45 blur-[4px]"
                      style={{ animationDelay: `${candle.id * 90}ms` }}
                    />
                  )}
                </div>

                {/* Wick */}
                <span className="h-2.5 w-[2px] rounded-full bg-[#3a202b]" />

                {/* Candle Body */}
                <div
                  className="w-3.5 rounded-t-md shadow-[inset_-2px_0_4px_rgba(143,34,64,0.16)] sm:w-4"
                  style={{
                    height: `${candle.height}px`,
                    background: `linear-gradient(180deg, ${candle.color} 0%, #e7bfd0 100%)`,
                  }}
                />
              </div>
            ))}
          </div>

          {/* Top Cake Tier */}
          <div className="relative z-10 h-20 w-[min(68vw,280px)] overflow-hidden rounded-t-[24px] bg-gradient-to-r from-[#ecd2d5] via-[#fffaf7] to-[#e4c2cc] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.5)] sm:h-24">
            {/* Frosting Drips */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-7 bg-gradient-to-b from-[#fffafd] to-[#f7d8e4]"
              style={{
                borderBottomLeftRadius: '18px',
                borderBottomRightRadius: '18px',
              }}
            />
            <div className="absolute inset-x-4 bottom-2.5 flex justify-between">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#faebd2] to-[#c79958] shadow-sm"
                />
              ))}
            </div>
          </div>

          {/* Bottom Cake Tier */}
          <div className="relative z-10 -mt-1 h-24 w-[min(82vw,356px)] overflow-hidden rounded-t-[22px] rounded-b-[16px] bg-gradient-to-r from-[#d89bb0] via-[#fae3ec] to-[#cf8ea5] shadow-[0_28px_50px_-20px_rgba(0,0,0,0.65)] sm:h-28">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#fff9fb] to-[#f5ccd9]"
              style={{
                borderBottomLeftRadius: '22px',
                borderBottomRightRadius: '22px',
              }}
            />
            <div className="absolute inset-x-10 bottom-5 flex items-center justify-around">
              {[0, 1, 2].map((i) => (
                <svg
                  key={i}
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="#b83254"
                  opacity="0.72"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7.4-4.7-9.6-9.2C.6 8.1 2.7 4 6.7 4c2.1 0 4 1.1 5.3 2.8C13.3 5.1 15.2 4 17.3 4c4 0 6.1 4.1 4.3 7.8C19.4 16.3 12 21 12 21z" />
                </svg>
              ))}
            </div>
          </div>

          {/* Gold Pedestal Stand */}
          <div className="relative -mt-1 flex flex-col items-center">
            <div className="h-4 w-[min(90vw,392px)] rounded-full bg-gradient-to-r from-[#b88a44] via-[#faebd2] to-[#b88a44] shadow-[0_10px_28px_rgba(0,0,0,0.5)]" />
            <div className="h-7 w-20 bg-gradient-to-r from-[#a87c3b] via-[#e9cc99] to-[#a87c3b]" />
            <div className="h-3.5 w-[min(46vw,176px)] rounded-full bg-gradient-to-r from-[#b88a44] via-[#f6e2be] to-[#b88a44] shadow-[0_14px_30px_rgba(0,0,0,0.5)]" />
          </div>
        </motion.div>

        {/* Action & Wish Message */}
        <div className="mt-10 min-h-[124px]">
          <AnimatePresence mode="wait">
            {candlesLit ? (
              <motion.div
                key="wish-button-wrap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: ROMANTIC_EASE }}
                className="flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={handleMakeWish}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-gold/55 bg-gradient-to-r from-[#b9843b] via-[#e5c38a] to-[#c9984c] px-8 py-4 text-sm font-semibold tracking-wide text-[#2a1220] shadow-[0_16px_42px_-12px_rgba(229,195,138,0.68)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-10px_rgba(229,195,138,0.8)] active:scale-[0.98] sm:text-base"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {config.cake.buttonLabel}
                </button>
                <p className="mt-3 text-xs text-blush/65">
                  Close your eyes, make a quiet wish, then tap the button.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="wish-granted"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: ROMANTIC_EASE }}
                className="flex flex-col items-center"
              >
                <p className="glow-title font-serif text-3xl italic text-cream sm:text-4xl">
                  {config.cake.wishGrantedMessage}
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onContinue}
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-blush/45 bg-gradient-to-r from-rose-deep via-rose to-[#d75e80] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(199,65,102,0.72)] transition hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    Open Your Hidden Gift
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRelight}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-5 py-3.5 text-sm font-medium text-blush-soft transition hover:bg-white/15"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Relight Candles
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
