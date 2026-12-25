import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Maximize2, X } from 'lucide-react';
import { defaultViewport, fadeUpVariant, ROMANTIC_EASE } from '../animations/variants';
import type { BirthdayConfig, MemoryItem } from '../config/birthdayConfig';
import { RomanticDivider } from './RomanticDivider';
import { FloatingHearts } from './FloatingHearts';

interface MemoryGalleryProps {
  config: BirthdayConfig;
}

export function MemoryGallery({ config }: MemoryGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const memories = config.memories.items;
  const activeMemory: MemoryItem | null =
    selectedIndex !== null ? memories[selectedIndex] ?? null : null;

  // Open / close native <dialog> modally
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  // Safari fallback for closedby="any" light dismiss + Esc sync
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
      if (pressedOutside && outside(e) && dialog.open) {
        dialog.close();
      }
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

  // Keyboard arrow navigation inside open lightbox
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

  return (
    <section
      id="memories"
      className="cream-paper-bg section-pad relative scroll-mt-0 overflow-hidden px-4 text-ink sm:px-8 sm:py-32"
    >
      <FloatingHearts variant="light" density="subtle" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            custom={0.04}
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 rounded-full border border-rose/20 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-rose-deep uppercase backdrop-blur-sm"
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

        {/* Timeline Scrapbook Layout */}
        <div className="relative mt-16 sm:mt-20">
          {/* Central Spine (Desktop) / Left Rail (Mobile) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[1.5px] bg-gradient-to-b from-transparent via-rose/35 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-16">
            {memories.map((memory, idx) => {
              const isEven = idx % 2 === 0;
              const tiltClass =
                idx % 3 === 0
                  ? 'md:-rotate-1'
                  : idx % 3 === 1
                    ? 'md:rotate-1'
                    : 'md:-rotate-[0.6deg]';

              return (
                <motion.article
                  key={memory.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={defaultViewport}
                  transition={{ duration: 0.8, delay: 0.06, ease: ROMANTIC_EASE }}
                  className="relative grid items-center gap-6 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Timeline Heart Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-8 left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-rose/35 bg-white shadow-[0_6px_18px_rgba(199,65,102,0.22)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  >
                    <Heart className="h-3.5 w-3.5 fill-rose text-rose" />
                  </div>

                  {/* Polaroid / Matted Photo Frame */}
                  <div
                    className={
                      isEven ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`Expand photo: ${memory.title}`}
                      className={`group block w-full cursor-pointer rounded-[20px] bg-white p-3.5 pb-5 text-left shadow-[0_22px_50px_-24px_rgba(74,22,42,0.3)] ring-1 ring-rose/10 transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-24px_rgba(143,34,64,0.34)] ${tiltClass}`}
                    >
                      <div
                        className={`relative overflow-hidden rounded-[14px] bg-blush-soft ${
                          memory.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={memory.image}
                          alt={memory.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-velvet/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium text-ink opacity-0 shadow-sm backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                          <Maximize2 className="h-3 w-3 text-rose" aria-hidden="true" />
                          View
                        </span>
                      </div>

                      <div className="mt-4 flex items-start justify-between gap-3 px-1">
                        <div>
                          <p className="font-script text-2xl leading-tight text-ink">
                            {memory.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                            {memory.caption}
                          </p>
                        </div>
                        <span className="shrink-0 font-serif text-lg italic text-rose/65">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Companion Editorial Poetic Note */}
                  <div
                    className={
                      isEven
                        ? 'md:order-2 md:pl-8 md:text-left'
                        : 'md:order-1 md:pr-8 md:text-right'
                    }
                  >
                    <p className="inline-block rounded-full border border-rose/18 bg-white/65 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-rose-deep uppercase">
                      {memory.tag}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-medium text-ink sm:text-3xl">
                      {memory.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {memory.story}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Gentle note explaining placeholder photos */}
        <p className="mt-14 text-center text-xs text-ink-muted/80">
          Tip: Swap these keepsake placeholders with your own photos anytime in{' '}
          <code className="rounded bg-rose/10 px-1.5 py-0.5 text-rose-deep">
            src/assets/images/
          </code>
          .
        </p>
      </div>

      {/* Native Accessible Modal Lightbox */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="memory-lightbox-title"
        className="memory-dialog"
      >
        {activeMemory && (
          <div className="relative overflow-hidden rounded-3xl border border-blush/25 bg-[#21101e]/95 shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close photo viewer"
              autoFocus
              className="absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-velvet/70 text-cream backdrop-blur-md transition hover:border-blush/50 hover:bg-rose/80"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid max-h-[88dvh] items-center overflow-y-auto md:grid-cols-[1.2fr_0.8fr] md:overflow-hidden">
              <div className="relative flex max-h-[52dvh] items-center justify-center bg-black/35 md:max-h-[86dvh]">
                <img
                  src={activeMemory.image}
                  alt={activeMemory.alt}
                  className="max-h-[52dvh] w-full object-contain md:max-h-[86dvh]"
                />
                {memories.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous memory"
                      className="absolute left-2.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-velvet/75 text-cream backdrop-blur-md transition hover:bg-rose/80 active:scale-95 sm:left-3"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next memory"
                      className="absolute right-2.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-velvet/75 text-cream backdrop-blur-md transition hover:bg-rose/80 active:scale-95 sm:right-3"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 text-left sm:p-8">
                <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
                  {activeMemory.tag} · {String((selectedIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(memories.length).padStart(2, '0')}
                </p>
                <h1
                  id="memory-lightbox-title"
                  className="mt-2 font-serif text-3xl font-medium text-cream"
                >
                  {activeMemory.title}
                </h1>
                <p className="mt-3 font-script text-2xl text-blush">
                  {activeMemory.caption}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-blush-soft/80">
                  {activeMemory.story}
                </p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
