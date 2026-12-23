import { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const DIRECTION_OFFSETS = {
  up: { x: 0, y: 44, scale: 0.97 },
  down: { x: 0, y: -36, scale: 0.97 },
  left: { x: -48, y: 0, scale: 0.98 },
  right: { x: 48, y: 0, scale: 0.98 },
  scale: { x: 0, y: 20, scale: 0.9 },
};

/**
 * Re-playable GPU-accelerated enter/appear animation wrapper on scroll & section tag clicks.
 */
export default function BlueprintReveal({
  children,
  delay = 0,
  direction = 'up',
  immediate = false,
  sectionId = '',
  className = '',
}) {
  const controls = useAnimation();
  const offset = DIRECTION_OFFSETS[direction] || DIRECTION_OFFSETS.up;

  const variants = {
    hidden: { opacity: 0, filter: 'blur(4px)', ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  useEffect(() => {
    if (immediate) {
      controls.set('hidden');
      const id = window.requestAnimationFrame(() => controls.start('visible'));
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, [immediate, controls]);

  useEffect(() => {
    if (!sectionId) return undefined;
    const onSectionEnter = (e) => {
      if (e.detail?.id === sectionId) {
        controls.set('hidden');
        window.requestAnimationFrame(() => controls.start('visible'));
      }
    };
    window.addEventListener('portfolio:section-enter', onSectionEnter);
    return () => window.removeEventListener('portfolio:section-enter', onSectionEnter);
  }, [sectionId, controls]);

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate={controls}
      whileInView="visible"
      viewport={{ once: false, amount: 0.02 }}
      onViewportLeave={() => controls.set('hidden')}
      className={className}
    >
      {children}
    </motion.div>
  );
}
