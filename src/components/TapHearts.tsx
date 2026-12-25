import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface TapHeart {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  drift: number;
  rotate: number;
}

interface TapHeartsProps {
  disabled?: boolean;
}

const HEART_COLORS = ['#f6a5bd', '#ff7da4', '#e5c38a', '#f4c7d4', '#d8c7ee'];

let heartSeq = 0;

/**
 * Spawns delicate floating hearts wherever she taps on the screen
 * (ignoring button clicks and modal interactions so UI feels clean).
 */
export function TapHearts({ disabled = false }: TapHeartsProps) {
  const [hearts, setHearts] = useState<TapHeart[]>([]);

  const handlePointer = useCallback(
    (e: PointerEvent) => {
      if (disabled) return;
      const target = e.target as HTMLElement | null;
      if (
        !target ||
        target.closest('button, a, dialog, input, textarea, select, [role="dialog"]')
      ) {
        return;
      }

      const id = (heartSeq += 1);
      const heart: TapHeart = {
        id,
        x: e.clientX,
        y: e.clientY,
        color: HEART_COLORS[id % HEART_COLORS.length],
        size: 16 + (id % 3) * 5,
        drift: ((id % 2 === 0 ? 1 : -1) * (14 + (id % 18))),
        rotate: (id % 2 === 0 ? 1 : -1) * 18,
      };

      setHearts((prev) => [...prev.slice(-10), heart]);
      window.setTimeout(() => {
        setHearts((prev) => prev.filter((item) => item.id !== id));
      }, 1150);
    },
    [disabled],
  );

  useEffect(() => {
    window.addEventListener('pointerdown', handlePointer, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointer);
  }, [handlePointer]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            initial={{ opacity: 0.92, scale: 0.4, x: 0, y: 0, rotate: 0 }}
            animate={{
              opacity: 0,
              scale: 1.25,
              x: h.drift,
              y: -76,
              rotate: h.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              left: h.x - h.size / 2,
              top: h.y - h.size / 2,
            }}
          >
            <svg
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              fill={h.color}
              style={{ filter: `drop-shadow(0 0 8px ${h.color})` }}
            >
              <path d="M12 21s-7.4-4.7-9.6-9.2C.6 8.1 2.7 4 6.7 4c2.1 0 4 1.1 5.3 2.8C13.3 5.1 15.2 4 17.3 4c4 0 6.1 4.1 4.3 7.8C19.4 16.3 12 21 12 21z" />
            </svg>
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
