/**
 * animationHooks.ts
 * Hooks Framer Motion réutilisables.
 */

import { useMemo, useRef, type PointerEvent } from 'react';
import {
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/** true si l'utilisateur préfère moins d'animations. */
export function useMotionSafe(): boolean {
  return useReducedMotion() ?? false;
}

/**
 * Parallax suivant la souris (souris uniquement, pas sur écran tactile).
 *   const { handlers, style } = useMouseParallax(14);
 *   <div {...handlers}><motion.img style={style} /></div>
 */
export function useMouseParallax(strength = 14, tilt = 4) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });

  const x = useTransform(sx, [-0.5, 0.5], [-strength, strength]);
  const y = useTransform(sy, [-0.5, 0.5], [-strength, strength]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-tilt, tilt]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [tilt, -tilt]);

  const handlers = useMemo(
    () => ({
      onPointerMove: (e: PointerEvent<HTMLElement>) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      },
      onPointerLeave: () => {
        mx.set(0);
        my.set(0);
      },
    }),
    [reduce, mx, my],
  );

  return { handlers, style: reduce ? undefined : { x, y, rotateX, rotateY } };
}

/**
 * Parallax lié au scroll.
 *   const { ref, y } = useScrollParallax(80);
 *   <div ref={ref}><motion.img style={{ y }} /></div>
 */
export function useScrollParallax(distance = 60) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [-distance, distance],
  );
  return { ref, y, scrollYProgress };
}

/**
 * Progression de la page (0 → 1).
 * Valeur brute du scroll, sans ressort : rien n'est recalculé en JavaScript
 * à chaque image pendant le défilement, et la barre suit le doigt sans retard.
 * (Pour retrouver l'effet lissé : useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 }).)
 */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return scrollYProgress;
}