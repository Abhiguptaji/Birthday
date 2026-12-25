import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Delete, Heart, Lock, SendHorizontal, Sparkles } from 'lucide-react';
import { ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { FloatingHearts } from './FloatingHearts';

interface PasscodeLockProps {
  config: BirthdayConfig;
  onUnlock: () => void;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

export function PasscodeLock({ config, onUnlock }: PasscodeLockProps) {
  const { passcode } = config;
  const codeLength = passcode.code.length || 4;
  const [digits, setDigits] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [shakeTick, setShakeTick] = useState(0);

  const stars = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        top: `${(i * 29 + 6) % 94}%`,
        left: `${(i * 41 + 9) % 96}%`,
        size: 1.5 + (i % 3),
        dur: `${3 + (i % 4)}s`,
        delay: `${-((i * 0.6) % 4)}s`,
      })),
    [],
  );

  const verifyCode = useCallback(
    (attempt: string) => {
      if (status === 'success') return;
      if (attempt.length < codeLength) {
        setStatus('error');
        setShakeTick((t) => t + 1);
        return;
      }

      if (attempt === passcode.code) {
        setStatus('success');
        window.setTimeout(() => {
          onUnlock();
        }, 580);
      } else {
        setStatus('error');
        setShakeTick((t) => t + 1);
        window.setTimeout(() => {
          setDigits('');
        }, 420);
      }
    },
    [codeLength, onUnlock, passcode.code, status],
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (status === 'success') return;
      setStatus('idle');
      setDigits((prev) => {
        if (prev.length >= codeLength) return prev;
        const next = prev + digit;
        if (next.length === codeLength) {
          window.setTimeout(() => verifyCode(next), 180);
        }
        return next;
      });
    },
    [codeLength, status, verifyCode],
  );

  const handleDelete = useCallback(() => {
    if (status === 'success') return;
    setStatus('idle');
    setDigits((prev) => prev.slice(0, -1));
  }, [status]);

  // Desktop keyboard support (0-9, Backspace, Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleDelete();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        verifyCode(digits);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [digits, handleDelete, handleDigit, verifyCode]);

  const activeSlot = Math.min(digits.length, codeLength - 1);

  return (
    <motion.section
      key="passcode-lock"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.65, ease: ROMANTIC_EASE },
      }}
      aria-label="Unlock your surprise"
      className="safe-top safe-bottom relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_90%_65%_at_50%_15%,#7c2d50_0%,#4b1c36_48%,#220e1e_100%)] px-4 py-8 text-center sm:min-h-dvh sm:px-6"
    >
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

      {/* Soft Romantic Bokeh Orbs */}
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute top-[14%] left-[8%] h-44 w-44 rounded-full bg-[#e8638c]/22 blur-[75px]"
        style={{ ['--bokeh-dur' as string]: '13s' }}
      />
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute right-[6%] bottom-[12%] h-52 w-52 rounded-full bg-gold/18 blur-[85px]"
        style={{ ['--bokeh-dur' as string]: '15s', ['--bokeh-delay' as string]: '-5s' }}
      />

      {/* Subtle corner decorative velvet curve echoing the cozy framed look */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#160814]/55 blur-[2px] sm:h-72 sm:w-72"
      />

      <FloatingHearts variant="dark" density="subtle" />

      <div className="relative z-10 flex w-full max-w-[360px] flex-col items-center">
        {/* Delicate Lock Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: ROMANTIC_EASE }}
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-blush/35 bg-white/10 shadow-[0_10px_26px_rgba(0,0,0,0.28)] backdrop-blur-md"
        >
          {status === 'success' ? (
            <Heart className="h-5 w-5 fill-[#ff85a7] text-[#ffd6e3]" aria-hidden="true" />
          ) : (
            <Lock className="h-5 w-5 text-gold" aria-hidden="true" />
          )}
        </motion.div>

        {/* Heading & Hint */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: ROMANTIC_EASE }}
          className="glow-title font-serif text-[2rem] leading-tight font-semibold tracking-tight text-white sm:text-[2.45rem]"
        >
          {passcode.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: ROMANTIC_EASE }}
          className="mt-2 max-w-[310px] text-[13px] leading-relaxed font-medium text-blush-soft/90 sm:text-sm"
        >
          {passcode.subtitle}{' '}
          <span aria-hidden="true" className="text-[#ff85a7]">
            💕
          </span>
        </motion.p>

        {/* 4 Rounded Digit Slots */}
        <motion.div
          key={shakeTick}
          initial={false}
          animate={
            status === 'error'
              ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
              : status === 'success'
                ? { scale: [1, 1.06, 1] }
                : { x: 0 }
          }
          transition={{ duration: status === 'error' ? 0.42 : 0.35 }}
          role="group"
          aria-label="4-digit passcode display"
          className="mt-6 flex items-center justify-center gap-3 sm:gap-3.5"
        >
          {Array.from({ length: codeLength }).map((_, idx) => {
            const val = digits[idx];
            const isActive = status === 'idle' && idx === activeSlot && !val;
            const isFilled = Boolean(val);

            return (
              <div
                key={idx}
                aria-label={val ? `Digit ${idx + 1} entered` : `Digit ${idx + 1} empty`}
                className={`relative flex h-16 w-14 flex-col items-center justify-center rounded-2xl border-2 backdrop-blur-md transition-all duration-200 sm:h-[68px] sm:w-[58px] ${
                  status === 'success'
                    ? 'border-gold bg-gold/22 shadow-[0_0_24px_rgba(229,195,138,0.65)]'
                    : status === 'error'
                      ? 'border-[#ff6b8b] bg-[#ff6b8b]/18 shadow-[0_0_18px_rgba(255,107,139,0.45)]'
                      : isActive
                        ? 'border-gold bg-white/16 shadow-[0_0_20px_rgba(229,195,138,0.52)]'
                        : isFilled
                          ? 'border-blush/70 bg-white/18 shadow-[0_0_14px_rgba(244,199,212,0.28)]'
                          : 'border-blush/30 bg-white/10'
                }`}
              >
                {isFilled ? (
                  <span className="font-serif text-3xl font-semibold text-white tabular-nums">
                    {val}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className={`mt-7 h-2 w-2 rounded-full transition-colors ${
                      isActive ? 'bg-gold shadow-[0_0_8px_#e5c38a]' : 'bg-blush/40'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Status Feedback Message */}
        <div
          className="mt-3 min-h-[22px] text-xs font-medium"
          role="status"
          aria-live="polite"
        >
          {status === 'error' && (
            <p className="text-[#ffd0dc]">{passcode.wrongMessage}</p>
          )}
          {status === 'success' && (
            <p className="inline-flex items-center gap-1.5 text-gold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Unlocked! Opening your surprise...
            </p>
          )}
        </div>

        {/* Tactile 3D Pill Number Keypad */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: ROMANTIC_EASE }}
          className="mt-4 grid w-full max-w-[288px] grid-cols-3 gap-3.5 sm:max-w-[304px] sm:gap-4"
        >
          {KEYS.map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
              disabled={status === 'success'}
              aria-label={`Enter digit ${digit}`}
              className="flex h-15 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#d9bac7] bg-gradient-to-b from-[#fffdfd] to-[#f8ecf1] font-sans text-2xl font-bold text-[#3b152a] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.4)] transition duration-150 hover:from-white hover:to-[#fceef3] active:translate-y-[3px] active:border-b-[1px] active:shadow-[0_4px_10px_-4px_rgba(0,0,0,0.35)] disabled:opacity-65 sm:h-16"
            >
              {digit}
            </button>
          ))}

          {/* Backspace Key (soft blush) */}
          <button
            type="button"
            onClick={handleDelete}
            disabled={status === 'success' || digits.length === 0}
            aria-label="Delete last digit"
            className="flex h-15 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#d1a4b6] bg-gradient-to-b from-[#fde7ef] to-[#f3cddb] text-[#5e2240] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.4)] transition duration-150 hover:from-[#fff0f5] hover:to-[#f8d7e3] active:translate-y-[3px] active:border-b-[1px] disabled:cursor-default disabled:opacity-55 sm:h-16"
          >
            <Delete className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* Zero Key */}
          <button
            type="button"
            onClick={() => handleDigit('0')}
            disabled={status === 'success'}
            aria-label="Enter digit 0"
            className="flex h-15 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#d9bac7] bg-gradient-to-b from-[#fffdfd] to-[#f8ecf1] font-sans text-2xl font-bold text-[#3b152a] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.4)] transition duration-150 hover:from-white hover:to-[#fceef3] active:translate-y-[3px] active:border-b-[1px] active:shadow-[0_4px_10px_-4px_rgba(0,0,0,0.35)] disabled:opacity-65 sm:h-16"
          >
            0
          </button>

          {/* Unlock / Confirm Key (vibrant rose-pink accent) */}
          <button
            type="button"
            onClick={() => verifyCode(digits)}
            disabled={status === 'success'}
            aria-label="Unlock surprise with entered code"
            className="flex h-15 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#a81d4f] bg-gradient-to-b from-[#ff5c8a] via-[#ef356e] to-[#d6245d] text-white shadow-[0_12px_26px_-8px_rgba(239,53,110,0.65)] transition duration-150 hover:brightness-105 active:translate-y-[3px] active:border-b-[1px] disabled:opacity-75 sm:h-16"
          >
            <SendHorizontal className="h-6 w-6" aria-hidden="true" />
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.45 }}
          className="mt-6 text-xs tracking-wide text-blush-soft/75"
        >
          Made with love just for {config.herName}
        </motion.p>
      </div>
    </motion.section>
  );
}
