import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FastForward, Heart, MailOpen, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { FloatingHearts } from './FloatingHearts';
import { RomanticDivider } from './RomanticDivider';

interface LoveLetterProps {
  config: BirthdayConfig;
  reducedMotion?: boolean;
}

export function LoveLetter({ config, reducedMotion = false }: LoveLetterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastTickRef = useRef(0);

  const fullText = useMemo(() => config.letter.paragraphs.join('\n\n'), [config.letter.paragraphs]);
  const effectiveCharCount = reducedMotion ? fullText.length : charCount;
  const isTypingDone = effectiveCharCount >= fullText.length;

  const playSoftTick = useCallback(() => {
    if (!sfxEnabled || reducedMotion) return;
    const nowMs = Date.now();
    if (nowMs - lastTickRef.current < 85) return;
    lastTickRef.current = nowMs;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760 + (nowMs % 140), now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.018, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }, [reducedMotion, sfxEnabled]);

  useEffect(() => {
    if (!isOpen || reducedMotion || charCount >= fullText.length) return;

    const ch = fullText[charCount] ?? '';
    const delay = ch === '\n' ? 50 : 24;
    const timer = window.setTimeout(() => {
      if (ch.trim().length > 0) playSoftTick();
      setCharCount((prev) => Math.min(prev + 2, fullText.length));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isOpen, charCount, fullText, reducedMotion, playSoftTick]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handleOpenLetter = () => {
    setIsOpen(true);
    setCharCount(reducedMotion ? fullText.length : 0);
  };

  const handleSkipTyping = () => {
    setCharCount(fullText.length);
  };

  const handleReplayTyping = () => {
    setCharCount(0);
  };

  const visibleText = fullText.slice(0, effectiveCharCount);
  const visibleParagraphs = visibleText.split('\n\n');

  return (
    <section
      id="letter"
      className="section-pad relative overflow-hidden bg-gradient-to-b from-[#f4e4ed] via-[#3a1a2f] to-[#20101e] px-4 sm:px-8 sm:py-32"
    >
      {/* Romantic Warm Candlelit Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/22 blur-[130px]"
      />

      {/* Rose petals drifting behind the open letter */}
      {isOpen && <FloatingHearts variant="dark" density="normal" />}

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center"
        >
          <motion.span
            custom={0.04}
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 rounded-full border border-blush/30 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-blush uppercase backdrop-blur-md"
          >
            <MailOpen className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            {config.letter.eyebrow}
          </motion.span>

          <motion.h2
            custom={0.12}
            variants={fadeUpVariant}
            className="glow-title mt-5 font-serif text-[2.25rem] leading-tight font-medium text-cream sm:text-5xl md:text-6xl"
          >
            {config.letter.title}
          </motion.h2>

          <RomanticDivider variant="dark" className="mt-4" />

          <motion.p
            custom={0.22}
            variants={fadeUpVariant}
            className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-blush-soft/80 sm:text-base"
          >
            {config.letter.subtitle}
          </motion.p>
        </motion.div>

        {/* Interactive Envelope -> Unfolded Letter */}
        <div className="mt-14 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.95 }}
                transition={{ duration: 0.65, ease: ROMANTIC_EASE }}
                className="flex flex-col items-center"
              >
                <div className="perspective-1200 relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-rose/30 via-gold/18 to-lavender/25 blur-2xl"
                  />
                  <button
                    type="button"
                    onClick={handleOpenLetter}
                    aria-label="Open my heart and read the love letter"
                    className="group relative block aspect-[11/7] w-[min(86vw,385px)] cursor-pointer rounded-2xl transition-transform duration-500 hover:-translate-y-1.5"
                  >
                    <div
                      className="absolute inset-0 rounded-2xl border border-gold/35 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.68)]"
                      style={{
                        background:
                          'linear-gradient(155deg, #f8ebe4 0%, #edd3d6 60%, #e1bac7 100%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="envelope-pocket-left absolute inset-0 rounded-2xl"
                      style={{
                        background: 'linear-gradient(135deg, #faf0eb 0%, #ebd2d6 100%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="envelope-pocket-right absolute inset-0 rounded-2xl"
                      style={{
                        background: 'linear-gradient(225deg, #f6e4e0 0%, #e4c3cc 100%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="envelope-pocket-bottom absolute inset-0 rounded-2xl"
                      style={{
                        background: 'linear-gradient(180deg, #fdf1ec 0%, #eccbd3 100%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="envelope-flap-clip absolute inset-0 rounded-t-2xl drop-shadow-[0_10px_14px_rgba(74,22,42,0.16)]"
                      style={{
                        background: 'linear-gradient(180deg, #fcf2ed 0%, #eac8d1 100%)',
                      }}
                    />
                    {/* Decorative Wax Seal Heart */}
                    <div className="wax-seal wax-seal-pulse absolute top-[57%] left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-blush/35 transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16">
                      <Heart className="h-6 w-6 fill-blush-soft text-blush-soft sm:h-7 sm:w-7" aria-hidden="true" />
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleOpenLetter}
                  className="mt-9 inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border border-blush/45 bg-gradient-to-r from-rose-deep via-rose to-[#d75e80] px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_16px_40px_-10px_rgba(199,65,102,0.72)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-10px_rgba(232,146,170,0.76)] active:scale-[0.98] sm:text-base"
                >
                  {config.letter.openButtonLabel}
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, ease: ROMANTIC_EASE }}
                className="letter-paper relative w-full rounded-[26px] px-5 py-9 text-ink sm:rounded-[28px] sm:px-12 sm:py-14"
                aria-label="Personal love letter"
              >
                {/* Delicate Gold Filigree Corner Accents */}
                <span aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 rounded-tl-md border-t border-l border-gold/65" />
                <span aria-hidden="true" className="pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 rounded-tr-md border-t border-r border-gold/65" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3.5 h-5 w-5 rounded-bl-md border-b border-l border-gold/65" />
                <span aria-hidden="true" className="pointer-events-none absolute right-3.5 bottom-3.5 h-5 w-5 rounded-br-md border-r border-b border-gold/65" />

                {/* Top wax heart divider */}
                <div className="mb-8 flex items-center justify-center gap-4">
                  <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-rose/40" />
                  <div className="wax-seal flex h-10 w-10 items-center justify-center rounded-full">
                    <Heart className="h-4 w-4 fill-blush-soft text-blush-soft" aria-hidden="true" />
                  </div>
                  <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-rose/40" />
                </div>

                <div className="space-y-4 font-script text-[23px] leading-[1.48] text-[#3e2230] sm:space-y-5 sm:text-[31px]">
                  {visibleParagraphs.map((para, idx) => (
                    <p key={idx} className="whitespace-pre-wrap">
                      {para}
                      {!isTypingDone && idx === visibleParagraphs.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-6 w-[2px] bg-rose align-middle opacity-75"
                        />
                      )}
                    </p>
                  ))}
                </div>

                {/* Signature reveals once letter completes */}
                <motion.div
                  initial={false}
                  animate={{ opacity: isTypingDone ? 1 : 0, y: isTypingDone ? 0 : 10 }}
                  transition={{ duration: 0.65, ease: ROMANTIC_EASE }}
                  className="mt-10 border-t border-rose/15 pt-6 text-right"
                >
                  <p className="font-serif text-sm italic text-ink-muted">
                    {config.letter.signOff}
                  </p>
                  <p className="mt-1 font-display text-4xl text-rose-deep sm:text-5xl">
                    {config.myName}
                  </p>
                </motion.div>

                {/* Subtle Reading & Optional Typewriter Chime Controls */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-rose/10 pt-5 text-xs">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="cursor-pointer font-medium text-ink-muted transition hover:text-rose-deep"
                  >
                    Fold envelope back
                  </button>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSfxEnabled((s) => !s)}
                      aria-label={sfxEnabled ? 'Mute typewriter sound' : 'Enable soft typewriter sound'}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose/20 bg-white/75 px-3 py-1.5 font-medium text-ink-muted transition hover:text-rose-deep"
                    >
                      {sfxEnabled ? (
                        <Volume2 className="h-3 w-3 text-rose" aria-hidden="true" />
                      ) : (
                        <VolumeX className="h-3 w-3" aria-hidden="true" />
                      )}
                      {sfxEnabled ? 'SFX On' : 'SFX Off'}
                    </button>

                    {!isTypingDone ? (
                      <button
                        type="button"
                        onClick={handleSkipTyping}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose/25 bg-rose/5 px-3.5 py-1.5 font-medium text-rose-deep transition hover:bg-rose/12"
                      >
                        <FastForward className="h-3 w-3" aria-hidden="true" />
                        Read instantly
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleReplayTyping}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose/25 bg-rose/5 px-3.5 py-1.5 font-medium text-rose-deep transition hover:bg-rose/12"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        Replay letter
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
