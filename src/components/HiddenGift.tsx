import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Gift, Heart, Sparkles } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { FloatingHearts } from './FloatingHearts';
import { RomanticDivider } from './RomanticDivider';

interface HiddenGiftProps {
  config: BirthdayConfig;
  onGiftOpened: () => void;
  onContinue: () => void;
}

export function HiddenGift({
  config,
  onGiftOpened,
  onContinue,
}: HiddenGiftProps) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    onGiftOpened();
  };

  return (
    <section
      id="gift"
      className="section-pad relative overflow-hidden bg-[linear-gradient(180deg,#1c1020_0%,#34142b_52%,#1d0d1d_100%)] px-4 text-center sm:px-8 sm:py-32"
    >
      {/* Ambient Aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] transition-all duration-1000 ${
          opened ? 'bg-gold/24 scale-110' : 'bg-rose/24 scale-100'
        }`}
      />

      <FloatingHearts variant="dark" density="subtle" />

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
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/8 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-gold uppercase backdrop-blur-sm sm:text-xs"
          >
            <Gift className="h-3.5 w-3.5" aria-hidden="true" />
            {config.hiddenGift.eyebrow}
          </motion.span>

          <motion.h2
            custom={0.12}
            variants={fadeUpVariant}
            className="glow-title mt-5 font-serif text-[2.25rem] leading-tight font-medium text-cream sm:text-5xl md:text-6xl"
          >
            {config.hiddenGift.title}
          </motion.h2>

          <RomanticDivider variant="dark" className="mt-4" />

          <motion.p
            custom={0.2}
            variants={fadeUpVariant}
            className="mt-4 max-w-lg text-sm leading-relaxed text-blush-soft/80 sm:text-base"
          >
            {config.hiddenGift.subtitle}
          </motion.p>
        </motion.div>

        {/* Interactive Animated Gift Box */}
        <div className="relative mt-16 flex min-h-[340px] flex-col items-center justify-center">
          {/* Emerging Glowing Heart on Open */}
          <AnimatePresence>
            {opened && (
              <motion.div
                key="emerging-heart"
                initial={{ opacity: 0, y: 60, scale: 0.3 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.95, ease: ROMANTIC_EASE }}
                className="mb-6 flex flex-col items-center"
              >
                <div className="relative flex h-28 w-28 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-rose/45 blur-2xl"
                  />
                  <div className="animate-heart-pulse relative flex h-24 w-24 items-center justify-center rounded-full border border-gold/45 bg-gradient-to-br from-rose/45 to-gold/25 shadow-[0_0_54px_rgba(244,165,189,0.55)]">
                    <Heart
                      className="h-12 w-12 fill-[#ff85a7] text-[#ffd6e3] drop-shadow-[0_0_16px_rgba(255,133,167,0.85)]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated Box */}
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="wrapped-gift"
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.92 }}
                transition={{ duration: 0.6, ease: ROMANTIC_EASE }}
                className="flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open hidden birthday gift box"
                  className="group relative flex cursor-pointer flex-col items-center transition-transform duration-500 hover:-translate-y-2 focus-visible:outline-offset-8"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -inset-6 rounded-full bg-gradient-to-tr from-rose/35 via-gold/25 to-lavender/25 blur-2xl opacity-75 transition-opacity group-hover:opacity-100"
                  />

                  {/* Satin Bow */}
                  <div className="relative z-20 -mb-2 flex items-end justify-center">
                    <div className="h-9 w-11 -rotate-20 rounded-[50%_50%_50%_0] border-4 border-gold bg-gold/25 shadow-md" />
                    <div className="z-10 -mx-2.5 h-5 w-6 rounded-full bg-gradient-to-br from-[#fae8c7] to-[#b88a44] shadow-md" />
                    <div className="h-9 w-11 rotate-20 rounded-[50%_50%_0_50%] border-4 border-gold bg-gold/25 shadow-md" />
                  </div>

                  {/* Lid */}
                  <div className="relative z-10 h-10 w-[min(66vw,240px)] rounded-xl border border-gold/45 bg-gradient-to-r from-[#8f2240] via-[#c74166] to-[#8f2240] shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-2.5 group-hover:-rotate-3">
                    <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#c79851] via-[#fae6c2] to-[#c79851]" />
                  </div>

                  {/* Base */}
                  <div className="relative -mt-1 h-32 w-[min(58vw,208px)] overflow-hidden rounded-b-2xl border border-gold/30 bg-gradient-to-br from-[#6e1732] via-[#a6294b] to-[#5d132b] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.72)] sm:h-36">
                    <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#c79851] via-[#fae6c2] to-[#c79851]" />
                    <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-b from-[#fae6c2]/90 to-[#c79851]/90 opacity-90" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={handleOpen}
                  className="mt-9 inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border border-gold/55 bg-gradient-to-r from-[#b9843b] via-[#e5c38a] to-[#c9984c] px-8 py-4 text-sm font-semibold tracking-wide text-[#2a1220] shadow-[0_18px_44px_-12px_rgba(229,195,138,0.68)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_54px_-10px_rgba(229,195,138,0.82)] active:scale-[0.98] sm:text-base"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {config.hiddenGift.buttonLabel}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-gift-message"
                initial={{ opacity: 0, y: 26, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: ROMANTIC_EASE }}
                className="glass-dark relative w-full max-w-xl rounded-[30px] border border-gold/30 px-6 py-9 sm:px-10 sm:py-11"
              >
                <h3 className="font-serif text-3xl font-medium text-cream sm:text-4xl">
                  {config.hiddenGift.revealTitle}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-blush-soft/90 sm:text-base">
                  {config.hiddenGift.revealMessage}
                </p>

                {config.hiddenGift.favoritePhoto && (
                  <div className="mx-auto mt-6 max-w-[260px] rounded-2xl bg-white p-2.5 pb-4 text-ink shadow-xl">
                    <img
                      src={config.hiddenGift.favoritePhoto}
                      alt={config.hiddenGift.favoritePhotoCaption || 'Favorite memory'}
                      className="aspect-[4/5] w-full rounded-xl object-cover"
                    />
                    {config.hiddenGift.favoritePhotoCaption && (
                      <p className="mt-2 font-script text-xl text-ink">
                        {config.hiddenGift.favoritePhotoCaption}
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={onContinue}
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-blush/45 bg-gradient-to-r from-rose-deep via-rose to-[#d75e80] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(199,65,102,0.72)] transition hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    {config.hiddenGift.continueLabel}
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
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
