import { motion } from 'framer-motion';
import { CalendarHeart, Heart } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig } from '../config/birthdayConfig';
import { DateEmblemCard } from './DateEmblemCard';
import { FloatingHearts } from './FloatingHearts';
import { RomanticDivider } from './RomanticDivider';

interface OurStoryProps {
  config: BirthdayConfig;
}

export function OurStory({ config }: OurStoryProps) {
  const entries = config.story.entries;

  return (
    <section
      id="story"
      className="section-pad relative overflow-hidden bg-[linear-gradient(180deg,#1a0d19_0%,#2b1326_52%,#221020_100%)] px-4 sm:px-8 sm:py-32"
    >
      {/* Subtle Twilight Halo */}
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute top-[22%] left-[8%] h-64 w-64 rounded-full bg-rose/18 blur-[100px]"
        style={{ ['--bokeh-dur' as string]: '14s' }}
      />
      <div
        aria-hidden="true"
        className="animate-bokeh pointer-events-none absolute right-[8%] bottom-[20%] h-64 w-64 rounded-full bg-lavender/15 blur-[100px]"
        style={{ ['--bokeh-dur' as string]: '16s', ['--bokeh-delay' as string]: '-5s' }}
      />

      <FloatingHearts variant="dark" density="subtle" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            custom={0.04}
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/6 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-gold uppercase backdrop-blur-sm sm:text-xs"
          >
            <CalendarHeart className="h-3.5 w-3.5" aria-hidden="true" />
            {config.story.eyebrow}
          </motion.span>

          <motion.h2
            custom={0.12}
            variants={fadeUpVariant}
            className="glow-title mt-5 font-serif text-[2.2rem] leading-tight font-medium text-cream sm:text-5xl md:text-6xl"
          >
            {config.story.title}
          </motion.h2>

          <RomanticDivider variant="dark" className="mt-4" />

          <motion.p
            custom={0.22}
            variants={fadeUpVariant}
            className="mt-4 text-sm leading-relaxed text-blush-soft/80 sm:text-base"
          >
            {config.story.subtitle}
          </motion.p>
        </motion.div>

        {/* Vertical Timeline Spine */}
        <div className="relative mt-16 sm:mt-20">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-4 w-[1.5px] bg-gradient-to-b from-transparent via-gold/45 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-16">
            {entries.map((entry, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={defaultViewport}
                  transition={{ duration: 0.85, delay: 0.06, ease: ROMANTIC_EASE }}
                  className="relative grid items-center gap-6 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Center Heart Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-8 left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-gold/55 bg-[#261122] shadow-[0_0_20px_rgba(229,195,138,0.38)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  >
                    <Heart className="h-3.5 w-3.5 fill-blush text-blush" />
                  </div>

                  {/* Heirloom Date / Optional Photo Card */}
                  <div
                    className={`group ${
                      isEven ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'
                    }`}
                  >
                    <div className="mx-auto max-w-[290px] rounded-[22px] border border-blush/20 bg-white/6 p-2.5 shadow-[0_26px_60px_-24px_rgba(0,0,0,0.68)] backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_28px_64px_-22px_rgba(229,195,138,0.28)] sm:max-w-[320px]">
                      <DateEmblemCard
                        dayBig={entry.dayBig}
                        monthYear={entry.monthYear}
                        palette={entry.palette}
                        image={entry.image}
                        alt={entry.alt || `${entry.title} — ${entry.dateLabel}`}
                        aspect="square"
                      />
                    </div>
                  </div>

                  {/* Story Copy */}
                  <div
                    className={
                      isEven
                        ? 'md:order-2 md:pl-8 md:text-left'
                        : 'md:order-1 md:pr-8 md:text-right'
                    }
                  >
                    <span className="inline-block rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                      {entry.dateLabel}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl font-medium text-cream sm:text-[2.2rem]">
                      {entry.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-blush-soft/80 sm:text-base">
                      {entry.note}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
