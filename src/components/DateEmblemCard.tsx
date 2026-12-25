import { Heart, Sparkles } from 'lucide-react';

interface DateEmblemCardProps {
  dayBig: string;
  monthYear: string;
  label?: string;
  palette: 'rose' | 'lavender' | 'gold' | 'burgundy';
  image?: string;
  alt?: string;
  aspect?: 'square' | 'portrait' | 'landscape';
}

const PALETTE_STYLES: Record<
  DateEmblemCardProps['palette'],
  { bg: string; glow: string; border: string; accent: string; text: string }
> = {
  burgundy: {
    bg: 'linear-gradient(155deg, #2d1122 0%, #581b36 55%, #2b0f20 100%)',
    glow: 'radial-gradient(circle at 50% 42%, rgba(232, 146, 170, 0.34), transparent 68%)',
    border: 'rgba(229, 195, 138, 0.38)',
    accent: '#e5c38a',
    text: '#fff6f0',
  },
  rose: {
    bg: 'linear-gradient(155deg, #4b1830 0%, #9b3356 52%, #3d1428 100%)',
    glow: 'radial-gradient(circle at 50% 40%, rgba(255, 200, 218, 0.36), transparent 68%)',
    border: 'rgba(251, 224, 232, 0.42)',
    accent: '#fbd4e1',
    text: '#ffffff',
  },
  lavender: {
    bg: 'linear-gradient(155deg, #2a1834 0%, #5d3d73 52%, #24142c 100%)',
    glow: 'radial-gradient(circle at 50% 42%, rgba(216, 199, 238, 0.36), transparent 68%)',
    border: 'rgba(216, 199, 238, 0.42)',
    accent: '#e7d9f8',
    text: '#fdf9ff',
  },
  gold: {
    bg: 'linear-gradient(155deg, #2d1620 0%, #6b3f36 50%, #2a131d 100%)',
    glow: 'radial-gradient(circle at 50% 42%, rgba(229, 195, 138, 0.4), transparent 68%)',
    border: 'rgba(229, 195, 138, 0.52)',
    accent: '#f5dcb0',
    text: '#fffaf2',
  },
};

export function DateEmblemCard({
  dayBig,
  monthYear,
  label,
  palette,
  image,
  alt = '',
  aspect = 'portrait',
}: DateEmblemCardProps) {
  const aspectClass =
    aspect === 'square'
      ? 'aspect-square'
      : aspect === 'landscape'
        ? 'aspect-[4/3]'
        : 'aspect-[4/5]';

  if (image) {
    return (
      <div className={`relative w-full overflow-hidden rounded-[14px] bg-velvet-soft ${aspectClass}`}>
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  const style = PALETTE_STYLES[palette];

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-[14px] px-4 text-center select-none ${aspectClass}`}
      style={{ background: style.bg }}
      aria-label={alt || `${dayBig} ${monthYear}`}
    >
      {/* Inner atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: style.glow }}
      />

      {/* Delicate double hairline keepsake frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[10px] border transition-transform duration-500 group-hover:scale-[0.985]"
        style={{ borderColor: style.border }}
      />

      {/* Corner dots */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-5 left-5 h-1 w-1 rounded-full opacity-75"
        style={{ backgroundColor: style.accent }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-5 right-5 h-1 w-1 rounded-full opacity-75"
        style={{ backgroundColor: style.accent }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 h-1 w-1 rounded-full opacity-75"
        style={{ backgroundColor: style.accent }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 bottom-5 h-1 w-1 rounded-full opacity-75"
        style={{ backgroundColor: style.accent }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {label && (
          <span
            className="mb-3 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.24em] uppercase opacity-90"
            style={{ color: style.accent }}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {label}
          </span>
        )}

        <span
          className="font-serif text-7xl leading-none font-normal tracking-tight drop-shadow-[0_10px_28px_rgba(0,0,0,0.42)] sm:text-[5.25rem]"
          style={{ color: style.text }}
        >
          {dayBig}
        </span>

        <span
          className="mt-3 text-xs font-medium tracking-[0.26em] uppercase"
          style={{ color: style.accent }}
        >
          {monthYear}
        </span>

        <span
          aria-hidden="true"
          className="my-3.5 h-[1px] w-12 opacity-60"
          style={{ backgroundColor: style.accent }}
        />

        <Heart
          className="h-4 w-4 opacity-90"
          style={{ color: style.accent, fill: style.accent }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
