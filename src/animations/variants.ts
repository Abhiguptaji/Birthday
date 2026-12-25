import type { Transition, Variants } from 'framer-motion';

export const ROMANTIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SOFT_SPRING: Transition = {
  type: 'spring',
  stiffness: 180,
  damping: 24,
  mass: 0.9,
};

export const GENTLE_SPRING: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 20,
  mass: 1,
};

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay,
      ease: ROMANTIC_EASE,
    },
  }),
};

export const softScaleVariant: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 14 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: ROMANTIC_EASE,
    },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

export const defaultViewport = { once: true, amount: 'some' as const };
