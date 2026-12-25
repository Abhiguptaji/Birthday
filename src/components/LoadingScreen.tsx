import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { ROMANTIC_EASE } from '../animations/variants';

interface LoadingScreenProps {
  visible: boolean;
  label?: string;
}

export function LoadingScreen({
  visible,
  label = 'Preparing something made with love...',
}: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: ROMANTIC_EASE } }}
          className="twilight-bg fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center"
          role="status"
          aria-live="polite"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: ROMANTIC_EASE }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="relative flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-rose/25 blur-xl" />
              <div className="glass-dark relative flex h-16 w-16 items-center justify-center rounded-full border border-blush/35">
                <Heart
                  className="animate-heart-pulse h-7 w-7 fill-blush text-blush"
                  aria-hidden="true"
                />
              </div>
            </div>
            <p className="font-serif text-xl italic tracking-wide text-blush-soft/90 sm:text-2xl">
              {label}
            </p>
            <div className="h-[1px] w-36 overflow-hidden rounded-full bg-blush/20">
              <motion.div
                className="h-full w-full origin-left bg-gradient-to-r from-transparent via-gold to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: ROMANTIC_EASE }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
