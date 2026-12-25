import { useEffect, useRef } from 'react';

interface ConfettiEffectProps {
  trigger: number;
  clearSignal?: number;
  intensity?: 'soft' | 'celebration' | 'grand';
  originY?: number;
  reducedMotion?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  rotation: number;
  vRot: number;
  gravity: number;
  drag: number;
  shape: 'ribbon' | 'circle' | 'heart' | 'spark';
  life: number;
  maxLife: number;
}

const PALETTE = [
  '#f4c7d4',
  '#e892aa',
  '#c74166',
  '#d8c7ee',
  '#e5c38a',
  '#fff3e4',
  '#f9b3c8',
];

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.55);
  ctx.bezierCurveTo(-s * 1.4, -s * 0.35, -s * 0.85, -s * 1.55, 0, -s * 0.6);
  ctx.bezierCurveTo(s * 0.85, -s * 1.55, s * 1.4, -s * 0.35, 0, s * 0.55);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function ConfettiEffect({
  trigger,
  clearSignal = 0,
  intensity = 'celebration',
  originY = 0.55,
  reducedMotion = false,
}: ConfettiEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  // Immediately clear all particles on Replay / reset
  useEffect(() => {
    if (clearSignal === 0) return;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    particlesRef.current = [];
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, [clearSignal]);

  useEffect(() => {
    if (trigger === 0 || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(window.innerWidth * dpr);
    const targetH = Math.round(window.innerHeight * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = intensity === 'grand' ? 155 : intensity === 'celebration' ? 95 : 48;
    const bursts = intensity === 'grand' ? 3 : 1;

    for (let b = 0; b < bursts; b += 1) {
      const originX =
        bursts === 1 ? w * 0.5 : b === 0 ? w * 0.25 : b === 1 ? w * 0.5 : w * 0.75;
      const startY = h * (bursts === 1 ? originY : b === 1 ? originY - 0.08 : originY);
      const perBurst = Math.floor(count / bursts);

      for (let i = 0; i < perBurst; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.65;
        const speed = (intensity === 'grand' ? 7 : 5.5) + Math.random() * 7.5;
        const shapePool: Particle['shape'][] = ['ribbon', 'heart', 'circle', 'spark'];
        const shape = shapePool[i % shapePool.length];
        particlesRef.current.push({
          x: originX + (Math.random() - 0.5) * 42,
          y: startY + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 2.5,
          size: shape === 'heart' ? 9 + Math.random() * 7 : 5 + Math.random() * 7,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          alpha: 1,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          gravity: shape === 'spark' ? 0.06 : 0.14 + Math.random() * 0.05,
          drag: 0.988,
          shape,
          life: 0,
          maxLife: 130 + Math.random() * 95,
        });
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const next: Particle[] = [];

      for (const p of particlesRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        const progress = p.life / p.maxLife;
        p.alpha = progress > 0.65 ? Math.max(0, 1 - (progress - 0.65) / 0.35) : 1;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.shape === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.rotation);
        } else if (p.shape === 'circle' || p.shape === 'spark') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillRect(-p.size * 0.5, -p.size * 0.24, p.size, p.size * 0.48);
          ctx.restore();
        }

        next.push(p);
      }

      ctx.globalAlpha = 1;
      particlesRef.current = next;

      if (next.length > 0) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafRef.current !== null && particlesRef.current.length === 0) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [trigger, intensity, originY, reducedMotion]);

  useEffect(() => {
    const onResize = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      particlesRef.current = [];
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
