import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { FloatingHearts } from './FloatingHearts';
import { RomanticDivider } from './RomanticDivider';

interface FinalSurpriseProps {
  config: BirthdayConfig;
  onGiftOpened: () => void;
  onReplay: () => void;
}

export function FinalSurprise({
  config,
  onGiftOpened,
  onReplay,
}: FinalSurpriseProps) {
  const [giftOpened, setGiftOpened] = useState(false);

  const stars = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        top: `${(i * 23 + 9) % 94}%`,
        left: `${(i * 39 + 5) % 96}%`,
        size: 1.5 + (i % 3),
        dur: `${3 + (i % 4)}s`,
        delay: `${-((i * 0.5) % 4)}s`,
      })),
    [],
  );

  const handleOpenGift = () => {
    if (giftOpened) return;
    setGiftOpened(true);
    onGiftOpened();
  };

  return (
    <section
      id="final"
      className="section-pad relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#1c1020_0%,#291228_50%,#140914_100%)] px-4 text-center sm:min-h-dvh sm:px-8 sm:py-32"
    >
      {/* Dreamy Finale Bokeh Halos */}
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute top-[18%] left-[12%] h-52 w-52 rounded-full bg-lavender/18 blur-[90px]"
        style={{ ['--bokeh-dur' as string]: '14s' }}
      />
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute right-[10%] bottom-[18%] h-52 w-52 rounded-full bg-gold/16 blur-[90px]"
        style={{ ['--bokeh-dur' as string]: '16s', ['--bokeh-delay' as string]: '-6s' }}
      />
      {/* Twinkling Finale Star Field */}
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

      {/* Emotional Deep Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] transition-all duration-1000 ${
          giftOpened ? 'bg-rose/35 scale-110' : 'bg-rose/22 scale-100'
        }`}
      />

      <FloatingHearts variant="dark" density="normal" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col items-center"
        >
          <motion.span
            custom={0.04}
            variants={fadeUpVariant}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-blush/30 bg-white/8 px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.14em] text-blush uppercase backdrop-blur-md sm:px-4 sm:text-xs sm:tracking-[0.2em]"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>{config.finalSurprise.eyebrow}</span>
          </motion.span>

          <RomanticDivider variant="dark" className="mt-6" />

          <motion.div
            custom={0.14}
            variants={fadeUpVariant}
            className="mt-6 space-y-4 font-serif text-[1.4rem] leading-relaxed font-normal text-cream sm:space-y-5 sm:text-3xl md:text-4xl"
          >
            {config.finalSurprise.openingLines.map((line, i) => (
              <p key={i} className={i === config.finalSurprise.openingLines.length - 1 ? 'glow-title italic text-blush-soft' : ''}>
                {line}
              </p>
            ))}
          </motion.div>
        </motion.div>

        {/* Interactive Final Gift Box / Grand Heart Reveal */}
        <div className="mt-14 min-h-[290px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!giftOpened ? (
              <motion.div
                key="gift-box"
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.08, y: -16 }}
                transition={{ duration: 0.6, ease: ROMANTIC_EASE }}
                className="flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={handleOpenGift}
                  aria-label="Open your final birthday gift"
                  className="group relative flex cursor-pointer flex-col items-center transition-transform duration-500 hover:-translate-y-2 focus-visible:outline-offset-8"
                >
                  {/* Ambient Halo */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-6 rounded-full bg-gradient-to-tr from-rose/35 via-gold/25 to-lavender/25 blur-2xl opacity-75 transition-opacity group-hover:opacity-100"
                  />

                  {/* Satin Bow */}
                  <div className="relative z-20 -mb-2 flex items-end justify-center">
                    <div className="h-9 w-11 -rotate-20 rounded-[50%_50%_50%_0] border-4 border-gold bg-gold/25 shadow-[0_6px_14px_rgba(0,0,0,0.3)]" />
                    <div className="z-10 -mx-2.5 h-5 w-6 rounded-full bg-gradient-to-br from-[#fae8c7] to-[#b88a44] shadow-md" />
                    <div className="h-9 w-11 rotate-20 rounded-[50%_50%_0_50%] border-4 border-gold bg-gold/25 shadow-[0_6px_14px_rgba(0,0,0,0.3)]" />
                  </div>

                  {/* Gift Lid (fluid for 320px+ phones) */}
                  <div className="relative z-10 h-10 w-[min(66vw,240px)] rounded-xl border border-gold/45 bg-gradient-to-r from-[#8f2240] via-[#c74166] to-[#8f2240] shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-2">
                    <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#c79851] via-[#fae6c2] to-[#c79851]" />
                  </div>

                  {/* Gift Base */}
                  <div className="relative -mt-1 h-32 w-[min(58vw,208px)] overflow-hidden rounded-b-2xl border border-gold/30 bg-gradient-to-br from-[#6e1732] via-[#a6294b] to-[#5d132b] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.72)] sm:h-36">
                    <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#c79851] via-[#fae6c2] to-[#c79851]" />
                    <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-b from-[#fae6c2]/90 to-[#c79851]/90 opacity-90" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpenGift}
                  className="mt-9 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-gold/55 bg-gradient-to-r from-[#b9843b] via-[#e5c38a] to-[#c9984c] px-8 py-4 text-sm font-semibold tracking-wide text-[#2a1220] shadow-[0_18px_44px_-12px_rgba(229,195,138,0.68)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_54px_-10px_rgba(229,195,138,0.82)] active:scale-[0.98] sm:text-base"
                >
                  <Gift className="h-4 w-4" aria-hidden="true" />
                  {config.finalSurprise.buttonLabel}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="gift-reveal"
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, ease: ROMANTIC_EASE }}
                className="glass-dark relative flex w-full max-w-2xl flex-col items-center rounded-[32px] border border-blush/35 px-7 py-10 sm:px-12 sm:py-14"
              >
                {/* Glowing Pulsing Center Heart with radiating rose halo rings */}
                <div className="relative mb-6 flex h-32 w-32 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-rose/40 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-1 rounded-full border border-blush/25"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full border border-dashed border-gold/25"
                  />
                  <div className="animate-heart-pulse relative flex h-24 w-24 items-center justify-center rounded-full border border-blush/45 bg-gradient-to-br from-rose/40 to-gold/22 shadow-[0_0_54px_rgba(232,146,170,0.52)]">
                    <Heart
                      className="h-12 w-12 fill-[#ff85a7] text-[#ffd6e3] drop-shadow-[0_0_16px_rgba(255,133,167,0.75)]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <p className="gold-shimmer-text font-display text-5xl sm:text-6xl md:text-7xl">
                  {config.finalSurprise.loveStatement.split(/(❤️)/g).map((part, i) =>
                    part === '❤️' ? (
                      <span key={i} className="emoji-crisp" aria-hidden="true">
                        ❤️
                      </span>
                    ) : (
                      <span key={i}>{part}</span>
                    ),
                  )}
                </p>

                <p className="mt-5 max-w-lg text-sm leading-relaxed text-blush-soft/90 sm:text-base">
                  {config.finalSurprise.giftMessage}
                </p>

                <p className="mt-6 font-script text-3xl text-gold sm:text-4xl">
                  Always yours, {config.myName}
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onGiftOpened}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-blush/35 bg-white/10 px-5 py-2.5 text-xs font-medium tracking-wide text-blush-soft transition hover:bg-white/18"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    More Sparkles
                  </button>

                  <button
                    type="button"
                    onClick={onReplay}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/40 bg-gradient-to-r from-rose-deep to-rose px-6 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md transition hover:-translate-y-0.5"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Replay Surprise
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Signature */}
        <footer className="mt-16 text-xs tracking-wide text-blush/50">
          Crafted with love for {config.herName} · Happy Birthday
        </footer>
      </div>
    </section>
  );
}
