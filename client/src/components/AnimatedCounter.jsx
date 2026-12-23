import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Counts smoothly from 0 up to the target integer while preserving zero-padding.
 */
export default function AnimatedCounter({ value, pad = 2, suffix = '' }) {
  const target = Number(value) || 0;
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced || target <= 0) {
      setDisplay(target);
      return undefined;
    }

    let frameId;
    const duration = 850;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease-out cubic
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [target, prefersReduced]);

  const formatted = String(display).padStart(pad, '0');
  return (
    <motion.span initial={{ opacity: 0.6 }} animate={{ opacity: 1 }}>
      {formatted}
      {suffix}
    </motion.span>
  );
}
