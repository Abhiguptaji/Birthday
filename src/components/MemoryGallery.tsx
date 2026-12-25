import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Maximize2, X } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig, MemoryItem } from '../config/birthdayConfig';
import { DateEmblemCard } from './DateEmblemCard';
import { FloatingHearts } from './FloatingHearts';
import { RomanticDivider } from './RomanticDivider';

interface MemoryGalleryProps {
  config: BirthdayConfig;
}

export function MemoryGallery({ config }: MemoryGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const memories = config.memories.items;
  const activeMemory: MemoryItem | null =
    selectedIndex !== null ? memories[selectedIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelectedIndex(null);
    };

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e) && dialog.open) dialog.close();
    };

    dialog.addEventListener('close', handleClose);
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % memories.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, memories.length]);

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + memories.length) % memories.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % memories.length,
    );
  };

  // Mobile swipe navigation inside lightbox
  const onLightboxTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };
  const onLightboxTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) showNext();
      else showPrev();
    }
  };

  return (
    <section
      id="memories"
      className="cream-paper-bg section-pad relative scroll-mt-0 overflow-hidden px-4 text-ink sm:px-8 sm:py-32"
    >
      <FloatingHearts variant="light" density="subtle" />

      <div className="relative z-10 mx-auto max-w-6xl">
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
            className="inline-flex items-center gap-2 rounded-full border border-rose/20 bg-white/75 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-rose-deep uppercase backdrop-blur-sm sm:text-xs"
          >
            <Heart className="h-3.5 w-3.5 fill-rose text-rose" aria-hidden="true" />
            {config.memories.eyebrow}
          </motion.span>

          <motion.h2
            custom={0.12}
            variants={fadeUpVariant}
            className="mt-5 font-serif text-[2.25rem] leading-tight font-medium tracking-tight text-ink sm:text-5xl md:text-6xl"
          >
            {config.memories.title}
          </motion.h2>

          <RomanticDivider variant="light" className="mt-4" />

          <motion.p
            custom={0.22}
            variants={fadeUpVariant}
            className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base"
          >
            {config.memories.subtitle}
          </motion.p>
        </motion.div>

        {/* Polaroid Scrapbook Grid */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {memories.map((memory, idx) => {
            const tiltClass =
              idx % 4 === 0
                ? 'md:-rotate-2'
                : idx % 4 === 1
                  ? 'md:rotate-[1.6deg]'
                  : idx % 4 === 2
                    ? 'md:-rotate-[1.2deg]'
                    : 'md:rotate-2';

            return (
              <motion.article
                key={memory.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={defaultViewport}
                transition={{
                  duration: 0.78,
                  delay: Math.min(idx * 0.08, 0.3),
                  ease: ROMANTIC_EASE,
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Open keepsake card for ${memory.dateLabel}: ${memory.title}`}
                  className={`group relative flex h-full w-full cursor-pointer flex-col rounded-[20px] bg-white p-3 pb-5 text-left shadow-[0_22px_50px_-24px_rgba(74,22,42,0.3)] ring-1 ring-rose/10 transition-all duration-500 hover:z-10 hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_32px_68px_-22px_rgba(199,65,102,0.36)] hover:ring-rose/30 ${tiltClass}`}
                >
                  {/* Little delicate washi tape accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[-1.5deg] rounded-sm bg-gradient-to-r from-blush/70 via-[#f8dfe7]/85 to-lavender/65 shadow-sm backdrop-blur-sm"
                  />

                  <div className="relative overflow-hidden rounded-[14px]">
                    <DateEmblemCard
                      dayBig={memory.dayBig}
                      monthYear={memory.monthYear}
                      label={memory.tag}
                      palette={memory.palette}
                      image={memory.image}
                      alt={memory.alt}
                      aspect="portrait"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-semibold text-ink opacity-0 shadow-sm transition duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3 text-rose" aria-hidden="true" />
                      Open
                    </span>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                    <div>
                      <p className="font-script text-[1.6rem] leading-tight text-ink">
                        {memory.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {memory.caption}
                      </p>
                    </div>
                    <p className="mt-3 flex items-center justify-between border-t border-rose/10 pt-2.5 text-[11px] font-semibold tracking-[0.14em] text-rose-deep uppercase">
                      <span>{memory.dateLabel}</span>
                      <span className="font-serif text-sm font-normal italic text-rose/65">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-12 text-center text-xs text-ink-muted/85">
          Tap any Polaroid to open it up close — swipe left or right on your phone to browse.
          Real photos can be added anytime in{' '}
          <code className="rounded bg-rose/10 px-1.5 py-0.5 text-rose-deep">
            src/assets/images/
          </code>
          .
        </p>
      </div>

      {/* Native Accessible Modal Lightbox with Mobile Swipe */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="memory-lightbox-title"
        className="memory-dialog"
      >
        {activeMemory && (
          <div
            onTouchStart={onLightboxTouchStart}
            onTouchEnd={onLightboxTouchEnd}
            className="relative overflow-hidden rounded-3xl border border-gold/25 bg-[#21101e]/95 shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
          >
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close keepsake viewer"
              autoFocus
              className="absolute top-3 right-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-velvet/75 text-cream backdrop-blur-md transition hover:border-blush/50 hover:bg-rose/80"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid max-h-[88dvh] items-center overflow-y-auto md:grid-cols-[1fr_1fr] md:overflow-hidden">
              <div className="relative flex items-center justify-center bg-black/25 p-5 sm:p-7">
                <div className="w-full max-w-[300px] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                  <DateEmblemCard
                    dayBig={activeMemory.dayBig}
                    monthYear={activeMemory.monthYear}
                    label={activeMemory.tag}
                    palette={activeMemory.palette}
                    image={activeMemory.image}
                    alt={activeMemory.alt}
                    aspect="portrait"
                  />
                </div>

                {memories.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous keepsake"
                      className="absolute left-2.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-velvet/75 text-cream backdrop-blur-md transition hover:bg-rose/80 active:scale-95 sm:left-3"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next keepsake"
                      className="absolute right-2.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-velvet/75 text-cream backdrop-blur-md transition hover:bg-rose/80 active:scale-95 sm:right-3"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 text-left sm:p-8">
                <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
                  {activeMemory.dateLabel} · {String((selectedIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(memories.length).padStart(2, '0')}
                </p>
                <h1
                  id="memory-lightbox-title"
                  className="mt-2 font-serif text-3xl font-medium text-cream sm:text-4xl"
                >
                  {activeMemory.title}
                </h1>
                <p className="mt-3 font-script text-2xl text-blush">
                  {activeMemory.caption}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-blush-soft/85">
                  {activeMemory.story}
                </p>
                <p className="mt-6 text-[11px] tracking-wide text-blush/60">
                  Tip: Swipe left/right on phone or use arrow keys.
                </p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
