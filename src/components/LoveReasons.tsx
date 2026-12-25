import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { RomanticDivider } from './RomanticDivider';

interface LoveReasonsProps {
  config: BirthdayConfig;
}

export function LoveReasons({ config }: LoveReasonsProps) {
  const reasons = config.reasons.items;
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [revealTick, setRevealTick] = useState(0);

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealRandomReason = () => {
    if (reasons.length <= 1) return;
    let next = Math.floor(Math.random() * reasons.length);
    if (next === spotlightIndex) {
      next = (next + 1) % reasons.length;
    }
    setSpotlightIndex(next);
    setRevealTick((t) => t + 1);
    const chosen = reasons[next];
    if (chosen) {
      setFlippedIds((prev) => ({ ...prev, [chosen.id]: true }));
    }
  };

  const flipAll = (open: boolean) => {
    const next: Record<string, boolean> = {};
    reasons.forEach((r) => {
      next[r.id] = open;
    });
    setFlippedIds(next);
  };

  const spotlight = reasons[spotlightIndex];
  const allOpen = reasons.length > 0 && reasons.every((r) => flippedIds[r.id]);

  return (
    <section
      id="reasons"
      className="section-pad relative overflow-hidden bg-gradient-to-b from-[#f6e8f1] via-[#fbf1f5] to-[#f4e4ed] px-4 text-ink sm:px-8 sm:py-32"
    >
      {/* Decorative Soft Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-0 h-[340px] w-[340px] rounded-full bg-lavender/45 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-0 h-[300px] w-[300px] rounded-full bg-blush/55 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.span
            custom={0.04}
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 rounded-full border border-rose/20 bg-white/75 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-rose-deep uppercase"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            {config.reasons.eyebrow}
          </motion.span>

          <motion.h2
            custom={0.12}
            variants={fadeUpVariant}
            className="mt-5 text-balance font-serif text-[2.2rem] leading-tight font-medium tracking-tight text-ink sm:text-5xl md:text-6xl"
          >
            {config.reasons.title}
          </motion.h2>

          <RomanticDivider variant="light" className="mt-4" />

          <motion.p
            custom={0.22}
            variants={fadeUpVariant}
            className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base"
          >
            {config.reasons.subtitle}
          </motion.p>
        </motion.div>

        {/* Spotlight Random Reason Card */}
        {spotlight && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.8, ease: ROMANTIC_EASE }}
            className="glass-light relative mx-auto mt-12 max-w-2xl overflow-hidden rounded-[28px] p-7 text-center sm:p-10"
          >
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.2em] text-rose-deep uppercase">
              <Heart className="h-3.5 w-3.5 fill-rose text-rose" aria-hidden="true" />
              Reason {String(spotlightIndex + 1).padStart(2, '0')} of {reasons.length}
            </div>

            <div className="min-h-[96px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${spotlight.id}-${revealTick}`}
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.42, ease: ROMANTIC_EASE }}
                >
                  <p className="font-serif text-2xl leading-snug font-medium text-ink sm:text-3xl">
                    “{spotlight.title}”
                  </p>
                  <p className="mt-2.5 text-sm text-ink-muted sm:text-base">
                    {spotlight.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={revealRandomReason}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-rose-deep to-rose px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(199,65,102,0.65)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(199,65,102,0.72)] active:scale-[0.98]"
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                Reveal Another Reason
              </button>

              <button
                type="button"
                onClick={() => flipAll(!allOpen)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-rose/25 bg-white/80 px-5 py-3 text-sm font-medium text-rose-deep transition hover:bg-white active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {allOpen ? 'Turn All Back' : 'Reveal All Cards'}
              </button>
            </div>
          </motion.div>
        )}

        {/* Interactive 3D Flip Card Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, idx) => {
            const isFlipped = Boolean(flippedIds[reason.id]);

            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={defaultViewport}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.04, 0.25),
                  ease: ROMANTIC_EASE,
                }}
                className="perspective-1200 min-h-[192px] h-48 sm:h-52"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(reason.id)}
                  aria-label={
                    isFlipped
                      ? `Reason ${idx + 1}: ${reason.title}. Click to flip back.`
                      : `Flip card ${idx + 1} to reveal a reason why I love you.`
                  }
                  className="preserve-3d relative h-full w-full cursor-pointer text-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Card Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-rose/18 bg-gradient-to-br from-white via-[#fff5f8] to-[#f4e9f8] p-6 text-center shadow-[0_16px_40px_-24px_rgba(112,34,62,0.3)] transition hover:border-rose/35">
                    <span className="font-serif text-4xl font-light text-rose/45">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <Heart
                      className="my-2.5 h-6 w-6 fill-blush text-rose transition-transform duration-300"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium tracking-[0.18em] text-ink-muted uppercase">
                      Tap to reveal
                    </span>
                  </div>

                  {/* Card Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-gold/35 bg-gradient-to-br from-[#34182d] via-[#4a1e37] to-[#2e1529] p-6 text-cream shadow-[0_18px_42px_-20px_rgba(45,14,32,0.55)]">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-sm italic text-gold">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <Heart
                        className="h-4 w-4 fill-blush text-blush"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-serif text-xl leading-snug font-medium text-cream sm:text-[22px]">
                        {reason.title}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-blush-soft/80">
                        {reason.detail}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-ink-muted/85">
          Currently showing {reasons.length} personal reasons — you can add as many more as
          you like (even all 100!) inside{' '}
          <code className="rounded bg-rose/10 px-1.5 py-0.5 text-rose-deep">
            src/config/birthdayConfig.ts
          </code>
          .
        </p>
      </div>
    </section>
  );
}
