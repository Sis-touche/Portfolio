/**
 * animations.ts
 * Presets et variants Framer Motion (aucun composant, aucun hook).
 *
 *   import { staggerContainer, fadeUp, buttonMotion } from '../../lib/animations';
 */

import type { Transition, Variants } from 'framer-motion';

/* ===== 1. PRESETS ===== */

type Bezier = [number, number, number, number];

export const EASE: Bezier = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: Bezier = [0.65, 0, 0.35, 1];

export const DURATION = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
  slower: 1.2,
} as const;

export const SPRING: Record<'soft' | 'base' | 'snappy' | 'bouncy', Transition> = {
  soft: { type: 'spring', stiffness: 120, damping: 18 },
  base: { type: 'spring', stiffness: 260, damping: 22 },
  snappy: { type: 'spring', stiffness: 400, damping: 18 },
  bouncy: { type: 'spring', stiffness: 300, damping: 10 },
};

/* ===== 2. VIEWPORT ===== */

export const viewportOnce = { once: true, amount: 0.2 };
export const viewportRepeat = { once: false, amount: 0.2 };

/* ===== 3. APPARITIONS ===== */

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: EASE } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE } },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE } },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: DURATION.slow, ease: EASE } },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: DURATION.slow, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: DURATION.base, ease: EASE } },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: SPRING.bouncy },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(12px)', y: 20 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE },
  },
};

export const rotateIn: Variants = {
  hidden: { opacity: 0, rotate: -8, y: 30 },
  visible: { opacity: 1, rotate: 0, y: 0, transition: { duration: DURATION.slow, ease: EASE } },
};

export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
};

/* ===== 4. TEXTE & MASQUES ===== */

/** Le parent doit avoir `overflow-hidden`. */
export const lineMask: Variants = {
  hidden: { y: '110%' },
  visible: { y: 0, transition: { duration: DURATION.slow, ease: EASE } },
};

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: '60%', rotateX: -40 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: DURATION.slow, ease: EASE },
  },
};

/* ===== 5. IMAGES & LIGNES ===== */

export const imageReveal: Variants = {
  hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0 round 24px)', scale: 1.1 },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0 round 24px)',
    scale: 1,
    transition: { duration: DURATION.slower, ease: EASE },
  },
};

export const imageRevealX: Variants = {
  hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0 round 24px)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0% 0 0 round 24px)',
    transition: { duration: DURATION.slower, ease: EASE },
  },
};

/** Ajouter style={{ originX: 0 }}. */
export const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1, ease: EASE } },
};

export const lineGrowY: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 1, ease: EASE } },
};

/* ===== 6. STAGGER ===== */

export const staggerContainer = (stagger = 0.12, delay = 0.1): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const staggerReverse = (stagger = 0.1, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay, staggerDirection: -1 },
  },
});

/* ===== 7. PANNEAUX, MODALES, MENUS (AnimatePresence) ===== */

export const overlay: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

export const slideInRight: Variants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: { duration: 0.65, ease: EASE } },
  exit: { x: '100%', transition: { duration: 0.5, ease: EASE_IN_OUT } },
};

export const slideInLeft: Variants = {
  hidden: { x: '-100%' },
  visible: { x: 0, transition: { duration: 0.65, ease: EASE } },
  exit: { x: '-100%', transition: { duration: 0.5, ease: EASE_IN_OUT } },
};

export const slideInBottom: Variants = {
  hidden: { y: '100%' },
  visible: { y: 0, transition: { duration: 0.65, ease: EASE } },
  exit: { y: '100%', transition: { duration: 0.5, ease: EASE_IN_OUT } },
};

export const modal: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: SPRING.base },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } },
};

export const collapse: Variants = {
  hidden: { height: 0, opacity: 0 },
  visible: { height: 'auto', opacity: 1, transition: { duration: 0.4, ease: EASE } },
  exit: { height: 0, opacity: 0, transition: { duration: 0.3, ease: EASE_IN_OUT } },
};

export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

/* ===== 8. INTERACTIONS (à étaler : <motion.button {...hoverLift} />) ===== */

export const hoverLift = {
  whileHover: { y: -4 },
  whileTap: { scale: 0.97 },
  transition: SPRING.snappy,
};

export const hoverScale = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  transition: SPRING.snappy,
};

export const buttonMotion = {
  whileHover: { y: -3, scale: 1.03 },
  whileTap: { scale: 0.96 },
  transition: SPRING.snappy,
};

export const cardHover = {
  whileHover: { y: -6 },
  transition: SPRING.base,
};

export const iconSpin = {
  whileHover: { rotate: 90 },
  transition: SPRING.base,
};

/* ===== 9. BOUCLES ===== */

export const floatLoop = {
  animate: { y: [0, -12, 0] },
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' } as Transition,
};

export const pulseLoop = {
  animate: { scale: [1, 1.3, 1], opacity: [1, 0.6, 1] },
  transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' } as Transition,
};

export const spinLoop = {
  animate: { rotate: 360 },
  transition: { duration: 8, repeat: Infinity, ease: 'linear' } as Transition,
};

export const shimmerLoop = {
  animate: { backgroundPosition: ['200% 0', '-200% 0'] },
  transition: { duration: 3, repeat: Infinity, ease: 'linear' } as Transition,
};