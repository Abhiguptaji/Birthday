import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { FloatingHearts } from './FloatingHearts';

interface BirthdayHeroProps {
  config: BirthdayConfig;
  onContinue: () => void;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
}

function computeCountdown(isoDate: string): CountdownState | null {
  const target = new Date(isoDate);
  if (Number.isNaN(target.getTime())) return null;

  const now = new Date();
  const isSameDay =
    now.getMonth() === target.getMonth() && now.getDate() === target.getDate();

  if (isSameDay) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true };
  }

  let next = new Date(now.getFullYear(), target.getMonth(), target.getDate());
  if (next.getTime() < now.getTime()) {
    next = new Date(now.getFullYear() + 1, target.getMonth(), target.getDate());
  }

  const diff = Math.max(0, next.getTime() - now.getTime());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isToday: false,
  };
}

function renderWithCrispEmoji(text: string) {
  return text.split(/(❤️)/g).map((part, i) =>
    part === '❤️' ? (
      <span key={i} className="emoji-crisp" aria-hidden="true">
        ❤️
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function BirthdayHero({ config, onContinue }: BirthdayHeroProps) {
  const [countdown, setCountdown] = useState<CountdownState | null>(() =>
    config.hero.birthdayDate ? computeCountdown(config.hero.birthdayDate) : null,
  );

  useEffect(() => {
    if (!config.hero.birthdayDate) return;
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(config.hero.birthdayDate!));
    }, 1000);
    return () => window.clearInterval(id);
  }, [config.hero.birthdayDate]);

  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        top: `${(i * 31 + 5) % 90}%`,
        left: `${(i * 47 + 9) % 95}%`,
        size: 1.5 + (i % 3),
        dur: `${3.5 + (i % 4)}s`,
        delay: `${-((i * 0.6) % 4)}s`,
      })),
    [],
  );

  return (
    <section
      id="hero"
      className="twilight-bg section-pad relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-4 sm:min-h-dvh sm:px-8"
    >
      {/* Warm Drifting Bokeh Orbs */}
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute top-[18%] right-[10%] h-48 w-48 rounded-full bg-gold/15 blur-[85px]"
        style={{ ['--bokeh-dur' as string]: '14s' }}
      />
      {/* Constellation Dots */}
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

      {/* Soft Radial Halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full bg-rose/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/5 bottom-16 h-[320px] w-[320px] rounded-full bg-lavender/15 blur-[110px]"
      />

      <FloatingHearts variant="dark" density="subtle" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Left Poetic Birthday Message */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <motion.span
            custom={0.05}
            variants={fadeUpVariant}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold uppercase backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {config.hero.eyebrow}
          </motion.span>

          <motion.h1
            custom={0.14}
            variants={fadeUpVariant}
            className="glow-title font-serif text-[2.65rem] leading-[1.06] font-medium tracking-tight text-cream sm:text-6xl xl:text-7xl"
          >
            <span className="block">{config.hero.headlineTop}</span>
            <span className="gold-shimmer-text mt-1 block font-display text-[3.35rem] leading-[1.08] font-normal sm:text-7xl xl:text-8xl">
              {renderWithCrispEmoji(config.hero.headlineAccent)}
            </span>
          </motion.h1>

          <motion.p
            custom={0.26}
            variants={fadeUpVariant}
            className="mt-6 max-w-xl font-serif text-xl leading-relaxed italic text-blush-soft/95 sm:text-2xl"
          >
            {config.hero.leadLine}
          </motion.p>

          <motion.p
            custom={0.36}
            variants={fadeUpVariant}
            className="mt-4 max-w-lg text-sm leading-relaxed text-blush-soft/75 sm:text-base"
          >
            {config.hero.description}
          </motion.p>

          {/* Optional Age / Countdown — only rendered if provided in birthdayConfig.ts */}
          {(config.hero.age || countdown) && (
            <motion.div
              custom={0.44}
              variants={fadeUpVariant}
              className="glass-dark mt-7 inline-flex flex-wrap items-center justify-center gap-4 rounded-2xl px-5 py-3.5 lg:justify-start"
            >
              {config.hero.age && (
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-3xl text-gold">{config.hero.age}</span>
                  <span className="text-xs tracking-wider text-blush-soft/75 uppercase">
                    Wonderful Years
                  </span>
                </div>
              )}
              {countdown && !countdown.isToday && (
                <div className="flex items-center gap-3 text-center">
                  {[
                    { label: 'Days', val: countdown.days },
                    { label: 'Hrs', val: countdown.hours },
                    { label: 'Min', val: countdown.minutes },
                    { label: 'Sec', val: countdown.seconds },
                  ].map((unit) => (
                    <div key={unit.label} className="min-w-[40px]">
                      <div className="font-serif text-2xl text-cream tabular-nums">
                        {String(unit.val).padStart(2, '0')}
                      </div>
                      <div className="text-[10px] tracking-widest text-blush/70 uppercase">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {countdown?.isToday && (
                <span className="text-xs font-medium tracking-wider text-gold uppercase">
                  Today is your day ✨
                </span>
              )}
            </motion.div>
          )}

          <motion.div
            custom={0.5}
            variants={fadeUpVariant}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={onContinue}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-blush/45 bg-gradient-to-r from-rose-deep via-rose to-[#d75e80] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_14px_34px_-10px_rgba(199,65,102,0.7)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-8px_rgba(232,146,170,0.75)] active:scale-[0.98] sm:text-base"
            >
              <span>{config.hero.ctaLabel}</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </motion.div>

        {/* Right Illustrated Romantic Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.95, delay: 0.2, ease: ROMANTIC_EASE }}
          className="relative mx-auto flex w-full max-w-[min(84vw,390px)] items-center justify-center lg:max-w-md"
        >
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-gradient-to-br from-rose/30 via-gold/20 to-lavender/20 blur-3xl"
          />

          <div className="glass-dark-subtle animate-float-slow relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-full border border-blush/25 p-7 sm:p-10">
            {/* Soft Gold Orbital Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-gold/25"
            />

            {/* Bespoke Layered SVG Cake Illustration */}
            <svg
              viewBox="0 0 280 260"
              className="relative z-10 w-[70%] max-w-[235px] shrink-0 drop-shadow-[0_18px_32px_rgba(0,0,0,0.45)]"
              role="img"
              aria-label="Illustrated romantic birthday cake with glowing candles"
            >
              <defs>
                <linearGradient id="heroPlate" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#d5b37c" />
                  <stop offset="50%" stopColor="#faebd2" />
                  <stop offset="100%" stopColor="#c3995b" />
                </linearGradient>
                <linearGradient id="heroTier1" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#e8b6c7" />
                  <stop offset="48%" stopColor="#fbe3ec" />
                  <stop offset="100%" stopColor="#d99cb1" />
                </linearGradient>
                <linearGradient id="heroTier2" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f7e8e3" />
                  <stop offset="50%" stopColor="#fffaf7" />
                  <stop offset="100%" stopColor="#ebd3cf" />
                </linearGradient>
                <linearGradient id="heroIcing" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff8fa" />
                  <stop offset="100%" stopColor="#f5cedc" />
                </linearGradient>
                <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fff6c7" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#ffb766" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ff7b8a" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Candle Halos */}
              <circle cx="106" cy="58" r="24" fill="url(#flameGlow)" />
              <circle cx="140" cy="48" r="28" fill="url(#flameGlow)" />
              <circle cx="174" cy="58" r="24" fill="url(#flameGlow)" />

              {/* Three Candles */}
              <g>
                <rect x="102" y="72" width="8" height="32" rx="4" fill="#f7dfe8" />
                <rect x="136" y="64" width="8" height="40" rx="4" fill="#fbe8ee" />
                <rect x="170" y="72" width="8" height="32" rx="4" fill="#ebd9f5" />
                <line x1="106" y1="72" x2="106" y2="66" stroke="#4a2c38" strokeWidth="1.5" />
                <line x1="140" y1="64" x2="140" y2="57" stroke="#4a2c38" strokeWidth="1.5" />
                <line x1="174" y1="72" x2="174" y2="66" stroke="#4a2c38" strokeWidth="1.5" />

                {/* Glowing Flames */}
                <path
                  d="M106 49 C101 57, 101 64, 106 66 C111 64, 111 57, 106 49 Z"
                  fill="#ffcf70"
                />
                <path
                  d="M106 54 C104 59, 104 63, 106 64 C108 63, 108 59, 106 54 Z"
                  fill="#fff9db"
                />
                <path
                  d="M140 39 C134 49, 134 56, 140 58 C146 56, 146 49, 140 39 Z"
                  fill="#ffcf70"
                />
                <path
                  d="M140 45 C137 51, 137 55, 140 56 C143 55, 143 51, 140 45 Z"
                  fill="#fff9db"
                />
                <path
                  d="M174 49 C169 57, 169 64, 174 66 C179 64, 179 57, 174 49 Z"
                  fill="#ffcf70"
                />
                <path
                  d="M174 54 C172 59, 172 63, 174 64 C176 63, 176 59, 174 54 Z"
                  fill="#fff9db"
                />
              </g>

              {/* Top Tier */}
              <rect x="78" y="102" width="124" height="52" rx="14" fill="url(#heroTier2)" />
              <path
                d="M78 114 Q92 132 106 116 Q120 135 134 117 Q148 134 162 117 Q176 135 190 116 Q198 124 202 114 L202 108 Q202 100 192 100 L88 100 Q78 100 78 108 Z"
                fill="url(#heroIcing)"
              />
              {/* Little Gold Pearls */}
              {[96, 114, 132, 148, 166, 184].map((cx) => (
                <circle key={cx} cx={cx} cy="150" r="3" fill="#e5c38a" />
              ))}

              {/* Bottom Tier */}
              <rect x="46" y="150" width="188" height="62" rx="16" fill="url(#heroTier1)" />
              <path
                d="M46 164 Q66 184 86 166 Q106 188 126 166 Q146 186 166 167 Q186 188 206 166 Q220 180 234 164 L234 156 Q234 148 222 148 L58 148 Q46 148 46 156 Z"
                fill="url(#heroIcing)"
              />
              {/* Decorative Rose Hearts on bottom tier */}
              {[95, 140, 185].map((hx) => (
                <path
                  key={hx}
                  transform={`translate(${hx - 7}, 182) scale(0.58)`}
                  d="M12 21s-7.4-4.7-9.6-9.2C.6 8.1 2.7 4 6.7 4c2.1 0 4 1.1 5.3 2.8C13.3 5.1 15.2 4 17.3 4c4 0 6.1 4.1 4.3 7.8C19.4 16.3 12 21 12 21z"
                  fill="#b83254"
                  opacity="0.72"
                />
              ))}

              {/* Gold Stand Plate */}
              <ellipse cx="140" cy="214" rx="112" ry="12" fill="url(#heroPlate)" />
              <path d="M116 224 L164 224 L154 242 L126 242 Z" fill="#c79f63" />
              <ellipse cx="140" cy="242" rx="44" ry="7" fill="url(#heroPlate)" />
            </svg>

            <span className="relative z-10 mt-1 max-w-[78%] text-center font-script text-[16px] leading-tight text-blush-soft/95 sm:mt-2 sm:max-w-[82%] sm:text-2xl">
              {config.hero.cakeNote}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom Gradient Bridge into Warm Cream Gallery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-20 bg-gradient-to-b from-transparent to-[#fdf8f5]/15"
      />
    </section>
  );
}
