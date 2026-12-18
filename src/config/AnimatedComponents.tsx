/**
 * AnimatedComponents.tsx
 * Composants Framer Motion prêts à l'emploi (ce fichier n'exporte que des composants).
 *
 * Ajuste les chemins d'import si tes 3 fichiers ne sont pas dans le même dossier.
 */

import { useEffect, useRef, type ReactNode } from 'react';
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';

import {
  fadeUp,
  staggerContainer,
  viewportOnce,
  wordReveal,
} from './animations';
import { useScrollProgress } from './animationHooks';

/** Barre de progression de lecture en haut de page. */
export function ScrollProgressBar({ className = '' }: { className?: string }) {
  const scaleX = useScrollProgress();
  return (
    <motion.div
      style={{ scaleX, originX: 0 }}
      className={`fixed left-0 right-0 top-0 z-[200] h-1 bg-gradient-to-r from-[#8E30D6] to-[#0A358C] ${className}`}
    />
  );
}

/**
 * Révèle son contenu quand il entre dans l'écran.
 *   <Reveal variants={fadeLeft} delay={0.2}>...</Reveal>
 */
export function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className,
  once = true,
  amount = 0.2,
}: {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
  once?: boolean;
  /** Part de l'élément visible (0 à 1) avant de déclencher. Utiliser une petite valeur pour les sections hautes. */
  amount?: number;
}) {
  const reduce = useReducedMotion();

  // Pas d'animation si l'utilisateur a réduit les animations système
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Les enfants (<motion.* variants={fadeUp}>) apparaissent en cascade au scroll.
 */
export function Stagger({
  children,
  stagger = 0.1,
  delay = 0.1,
  className,
}: {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Texte qui apparaît mot par mot.
 *   <TextReveal text="Créer des expériences uniques" className="text-4xl font-bold" />
 */
export function TextReveal({
  text,
  className,
  stagger = 0.06,
  delay = 0,
  as = 'h2',
}: {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
}) {
  const MotionTag = motion[as] as typeof motion.h2;

  return (
    <MotionTag
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={className}
      aria-label={text}
    >
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            variants={wordReveal}
            className="inline-block"
            style={{ transformOrigin: 'bottom' }}
            aria-hidden
          >
            {word}
            {'\u00A0'}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/**
 * Compteur animé (0 → value) déclenché quand il devient visible.
 *   <Counter value={98} suffix="%" />
 */
export function Counter({
  value,
  suffix = '',
  prefix = '',
  duration = 1.8,
  delay = 0,
  className,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration, delay, ease: 'easeOut' });
    return () => controls.stop();
  }, [inView, value, duration, delay, count]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

/**
 * Élément "magnétique" : suit légèrement le curseur.
 *   <Magnetic><button>Hire me</button></Magnetic>
 */
export function Magnetic({
  children,
  strength = 0.35,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });

  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Défilement horizontal infini (logos, technologies).
 *   <Marquee speed={30}>{logos}</Marquee>
 */
export function Marquee({
  children,
  speed = 30,
  className = '',
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  return (
    <div className={`flex overflow-hidden ${className}`}>
      {[0, 1].map((i) => (
        <motion.div
          key={i}
          aria-hidden={i === 1}
          className="flex shrink-0 items-center gap-8 pr-8"
          animate={{ x: ['0%', '-100%'] }}
          transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
        >
          {children}
        </motion.div>
      ))}
    </div>
  );
}