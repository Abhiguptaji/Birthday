import { type CSSProperties, useMemo } from 'react';

interface FloatingHeartsProps {
  variant?: 'dark' | 'light';
  density?: 'subtle' | 'normal';
  className?: string;
}

interface PetalItem {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  spinEnd: string;
  kind: 'petal' | 'heart' | 'spark';
  opacity: number;
}

export function FloatingHearts({
  variant = 'dark',
  density = 'normal',
  className = '',
}: FloatingHeartsProps) {
  const items = useMemo<PetalItem[]>(() => {
    const count = density === 'subtle' ? 12 : 18;
    const generated: PetalItem[] = [];

    for (let i = 0; i < count; i += 1) {
      const seed = (i * 37 + 13) % 100;
      const kind: PetalItem['kind'] =
        i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'petal' : 'spark';
      generated.push({
        id: i,
        left: `${((i * 100) / count + (seed % 7) - 3 + 100) % 100}%`,
        size: kind === 'spark' ? 4 + (seed % 4) : 11 + (seed % 10),
        duration: `${16 + (seed % 14)}s`,
        delay: `${-((seed * 0.24) % 18)}s`,
        driftX: `${(i % 2 === 0 ? 1 : -1) * (24 + (seed % 48))}px`,
        spinEnd: `${(i % 2 === 0 ? 1 : -1) * (160 + (seed % 180))}deg`,
        kind,
        opacity: variant === 'dark' ? 0.34 + (seed % 26) / 100 : 0.24 + (seed % 20) / 100,
      });
    }
    return generated;
  }, [density, variant]);

  const heartColor = variant === 'dark' ? '#f4b6c8' : '#c74166';
  const petalBg =
    variant === 'dark'
      ? 'linear-gradient(135deg, rgba(248, 198, 214, 0.85), rgba(199, 65, 102, 0.55))'
      : 'linear-gradient(135deg, rgba(244, 199, 212, 0.9), rgba(216, 199, 238, 0.72))';
  const sparkColor = variant === 'dark' ? '#f6dfb2' : '#d6a45b';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {items.map((item) => {
        const style: CSSProperties = {
          left: item.left,
          top: '-24px',
          opacity: item.opacity,
          ['--petal-dur' as string]: item.duration,
          ['--petal-delay' as string]: item.delay,
          ['--drift-x' as string]: item.driftX,
          ['--spin-end' as string]: item.spinEnd,
        };

        return (
          <span
            key={item.id}
            style={style}
            className="animate-petal absolute will-change-transform"
          >
            {item.kind === 'heart' && (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill={heartColor}
                aria-hidden="true"
              >
                <path d="M12 21s-7.4-4.7-9.6-9.2C.6 8.1 2.7 4 6.7 4c2.1 0 4 1.1 5.3 2.8C13.3 5.1 15.2 4 17.3 4c4 0 6.1 4.1 4.3 7.8C19.4 16.3 12 21 12 21z" />
              </svg>
            )}
            {item.kind === 'petal' && (
              <span
                style={{
                  display: 'block',
                  width: item.size,
                  height: item.size * 0.7,
                  background: petalBg,
                  borderRadius: '80% 0 80% 25%',
                }}
              />
            )}
            {item.kind === 'spark' && (
              <span
                style={{
                  display: 'block',
                  width: item.size,
                  height: item.size,
                  borderRadius: '9999px',
                  backgroundColor: sparkColor,
                  boxShadow: `0 0 10px ${sparkColor}`,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
