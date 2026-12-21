import { useEffect, useRef } from 'react';

export type ParticleShape = 'sunflower' | 'ring' | 'star' | 'heart' | 'text';

type ParticleBackgroundProps = {
  /** Formes successives : les particules passent de l'une à l'autre automatiquement */
  shapes?: ParticleShape[];
  /** Texte utilisé par la forme "text" (2 à 4 caractères, par exemple des initiales) */
  text?: string;
  /** Nombre de particules (par défaut : 150 sur mobile, 320 sur ordinateur) */
  count?: number;
  /** Taille de la forme (1 = taille par défaut) */
  scale?: number;
  colors?: string[];
  /** Opacité des particules (0 à 1) : baisse-la pour les rendre plus discrètes */
  opacity?: number;
  /** Délai entre deux changements de forme, en millisecondes */
  morphEvery?: number;
  /** true : ondulation et changements de forme permanents. false : immobile tant que rien ne les touche */
  ambient?: boolean;
  className?: string;
};

const TAU = Math.PI * 2;
const GOLDEN_ANGLE = 2.399963229728653;

const DEFAULT_SHAPES: ParticleShape[] = ['sunflower', 'ring', 'star', 'heart'];
const DEFAULT_COLORS = ['#8E30D6', '#6366F1', '#0A358C'];

// Réglages de la physique
const SPRING = 0.03; // force qui ramène chaque particule vers sa place
const DAMPING = 0.9; // freinage (plus proche de 1 = plus de rebond)
const MOUSE_RADIUS = 120; // zone d'influence du curseur, en pixels
const MOUSE_FORCE = 4; // force de répulsion du curseur

// Réglages de la vague (de gauche à droite)
const WAVE_K = TAU / 340; // longueur d'onde : environ 340 px
const WAVE_W = TAU / 4200; // une période toutes les 4,2 secondes
const WAVE_AY = 11; // amplitude verticale, en pixels
const WAVE_AX = 5; // amplitude horizontale, en pixels

// Changement de forme
const SWEEP_MS = 1100; // durée du balayage gauche → droite pendant le changement
const FIRST_MORPH_MS = 4000; // délai avant le premier changement

/* ---------- Génération des formes (coordonnées normalisées, environ -1 à 1) ---------- */

type Curve = (t: number) => [number, number];

const circle: Curve = (t) => [Math.cos(t * TAU), Math.sin(t * TAU)];

const heart: Curve = (t) => {
  const a = t * TAU;
  return [
    (16 * Math.sin(a) ** 3) / 17,
    -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17 - 0.15,
  ];
};

const star: Curve = (() => {
  const v: [number, number][] = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const r = k % 2 === 0 ? 1 : 0.45;
    v.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const lens = v.map((p, k) => {
    const q = v[(k + 1) % 10];
    return Math.hypot(q[0] - p[0], q[1] - p[1]);
  });
  const total = lens.reduce((s, l) => s + l, 0);

  return (t: number): [number, number] => {
    let d = t * total;
    for (let k = 0; k < 10; k++) {
      if (d <= lens[k] || k === 9) {
        const f = lens[k] ? d / lens[k] : 0;
        const p = v[k];
        const q = v[(k + 1) % 10];
        return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
      }
      d -= lens[k];
    }
    return [0, 0];
  };
})();

/** Contour (65 % des points) + contour intérieur réduit (35 %). */
function fromCurve(curve: Curve, n: number): Float32Array {
  const out = new Float32Array(n * 2);
  const outer = Math.round(n * 0.65);
  for (let i = 0; i < n; i++) {
    const isOuter = i < outer;
    const t = isOuter ? i / outer : (i - outer) / Math.max(1, n - outer);
    const [x, y] = curve(t);
    const s = isOuter ? 1 : 0.55;
    out[i * 2] = x * s;
    out[i * 2 + 1] = y * s;
  }
  return out;
}

/** Disque rempli en spirale (motif de tournesol). */
function sunflower(n: number): Float32Array {
  const out = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const r = Math.sqrt((i + 0.5) / n);
    const a = i * GOLDEN_ANGLE;
    out[i * 2] = Math.cos(a) * r;
    out[i * 2 + 1] = Math.sin(a) * r;
  }
  return out;
}

/** Points tirés au hasard dans les pixels d'un texte dessiné hors écran. */
function textPoints(text: string, n: number): Float32Array {
  const out = new Float32Array(n * 2);
  const W = 640;
  const H = 240;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!g) return out;

  const family = 'system-ui, sans-serif';
  g.fillStyle = '#000';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `800 ${H * 0.8}px ${family}`;
  const measured = g.measureText(text).width;
  if (measured > W * 0.92) g.font = `800 ${H * 0.8 * ((W * 0.92) / measured)}px ${family}`;
  g.fillText(text, W / 2, H / 2);

  const data = g.getImageData(0, 0, W, H).data;
  const pts: number[] = [];
  for (let y = 0; y < H; y += 3) {
    for (let x = 0; x < W; x += 3) {
      if (data[(y * W + x) * 4 + 3] > 128) pts.push((x - W / 2) / (W / 2), (y - H / 2) / (W / 2));
    }
  }
  if (!pts.length) return out;

  for (let i = 0; i < n; i++) {
    const k = Math.floor(Math.random() * (pts.length / 2)) * 2;
    out[i * 2] = pts[k];
    out[i * 2 + 1] = pts[k + 1];
  }
  return out;
}

function makeShape(shape: ParticleShape, n: number, text: string): Float32Array {
  switch (shape) {
    case 'ring':
      return fromCurve(circle, n);
    case 'star':
      return fromCurve(star, n);
    case 'heart':
      return fromCurve(heart, n);
    case 'text':
      return textPoints(text, n);
    default:
      return sunflower(n);
  }
}

/* ---------- Composant ---------- */

export default function ParticleBackground({
  shapes = DEFAULT_SHAPES,
  text = 'FA',
  count,
  scale = 1,
  colors = DEFAULT_COLORS,
  opacity = 0.02,
  morphEvery = 9000,
  ambient = true,
  className = '',
}: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Clés textuelles : l'effet ne se relance pas si le parent passe un nouveau tableau identique
  const shapesKey = shapes.join('|');
  const colorsKey = colors.join('|');

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const list = shapesKey.split('|') as ParticleShape[];
    const palette = colorsKey.split('|');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let n = 0;
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let radius = new Float32Array(0);
    let phase = new Float32Array(0); // décalage de la vague propre à chaque particule
    let delay = new Float32Array(0); // moment où chaque particule change de forme
    let target = new Uint8Array(0); // forme actuellement visée par chaque particule
    let homes: Float32Array[] = [];

    // Changement de forme
    let shapeIndex = 0;
    let morphing = false;
    let morphTo = 0;
    let morphStart = 0;
    let nextMorphAt = performance.now() + FIRST_MORPH_MS;

    let raf = 0;
    let running = false;
    let last = 0;
    let activeUntil = 0; // la souris ou le scroll sont "récents" jusqu'à cet instant
    let lastScrollY = window.scrollY;
    const mouse = { x: -9999, y: -9999 };

    // Quand un panneau plein écran est ouvert (menu, galerie, formulaire),
    // la page bloque son défilement : inutile d'animer ce que personne ne voit.
    const pageLocked = () => document.body.style.overflow === 'hidden';

    const layout = (intro: boolean) => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextN = count ?? (w < 640 ? 150 : 320);
      const reallocate = nextN !== n;
      n = nextN;

      // Position finale de chaque particule, pour chaque forme, ajustée à l'écran
      homes = list.map((shape) => {
        const pts = makeShape(shape, n, text);
        let mx = 0.001;
        let my = 0.001;
        for (let i = 0; i < n; i++) {
          mx = Math.max(mx, Math.abs(pts[i * 2]));
          my = Math.max(my, Math.abs(pts[i * 2 + 1]));
        }
        const s = Math.min((w * 0.38) / mx, (h * 0.34) / my) * scale;
        const out = new Float32Array(n * 2);
        for (let i = 0; i < n; i++) {
          out[i * 2] = w / 2 + pts[i * 2] * s;
          out[i * 2 + 1] = h / 2 + pts[i * 2 + 1] * s;
        }
        return out;
      });

      if (reallocate) {
        px = new Float32Array(n);
        py = new Float32Array(n);
        vx = new Float32Array(n);
        vy = new Float32Array(n);
        radius = new Float32Array(n);
        phase = new Float32Array(n);
        delay = new Float32Array(n);
        target = new Uint8Array(n).fill(shapeIndex);
        const home = homes[shapeIndex];
        for (let i = 0; i < n; i++) {
          radius[i] = 0.9 + Math.random() * 1.3;
          phase[i] = Math.random() * 1.4;
          // intro : les particules partent de positions aléatoires et se rassemblent en forme
          px[i] = intro ? Math.random() * w : home[i * 2];
          py[i] = intro ? Math.random() * h : home[i * 2 + 1];
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = opacity;
      // Un seul tracé par couleur (et non un par particule)
      for (let g = 0; g < palette.length; g++) {
        ctx.fillStyle = palette[g];
        ctx.beginPath();
        for (let i = g; i < n; i += palette.length) {
          const r = radius[i];
          ctx.moveTo(px[i] + r, py[i]);
          ctx.arc(px[i], py[i], r, 0, TAU);
        }
        ctx.fill();
      }
    };

    // Lance le passage à la forme suivante : un balayage de gauche à droite
    const startMorph = (now: number) => {
      morphTo = (shapeIndex + 1) % list.length;
      morphStart = now;
      morphing = true;
      for (let i = 0; i < n; i++) {
        const x = Math.min(Math.max(px[i] / w, 0), 1);
        delay[i] = x * SWEEP_MS;
      }
    };

    const frame = (now: number) => {
      if (pageLocked()) {
        running = false;
        return;
      }

      // Au calme (ni souris, ni scroll, ni changement de forme), 30 images par seconde
      // suffisent pour une ondulation douce : moitié moins de travail
      const interactive = now < activeUntil || morphing;
      if (!interactive && ambient && now - last < 30) {
        raf = requestAnimationFrame(frame);
        return;
      }

      const dt = Math.min((now - last) / 16.667, 2.5);
      last = now;

      if (ambient && list.length > 1 && !morphing && now >= nextMorphAt) startMorph(now);

      const elapsed = now - morphStart;
      const damp = Math.pow(DAMPING, dt);
      const radiusSq = MOUSE_RADIUS * MOUSE_RADIUS;
      let moving = false;

      for (let i = 0; i < n; i++) {
        // Pendant un changement de forme, chaque particule bascule quand le balayage l'atteint
        if (morphing && target[i] !== morphTo && elapsed >= delay[i]) {
          target[i] = morphTo;
          vy[i] -= 1 + Math.random(); // petit sursaut au moment de partir
        }

        const home = homes[target[i]];
        let tx = home[i * 2];
        let ty = home[i * 2 + 1];

        // Vague qui se propage de gauche à droite
        if (ambient) {
          const p = WAVE_K * tx - now * WAVE_W + phase[i];
          tx += Math.cos(p) * WAVE_AX;
          ty += Math.sin(p) * WAVE_AY;
        }

        let ax = (tx - px[i]) * SPRING;
        let ay = (ty - py[i]) * SPRING;

        // Répulsion par le curseur
        const dx = px[i] - mouse.x;
        const dy = py[i] - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < radiusSq && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = 1 - d / MOUSE_RADIUS;
          ax += (dx / d) * f * f * MOUSE_FORCE;
          ay += (dy / d) * f * f * MOUSE_FORCE;
        }

        vx[i] = (vx[i] + ax * dt) * damp;
        vy[i] = (vy[i] + ay * dt) * damp;
        px[i] += vx[i] * dt;
        py[i] += vy[i] * dt;

        if (
          !moving &&
          Math.abs(vx[i]) + Math.abs(vy[i]) + (Math.abs(ax) + Math.abs(ay)) * 4 > 0.08
        ) {
          moving = true;
        }
      }

      // Fin du balayage : tout le monde a la nouvelle forme
      if (morphing && elapsed > SWEEP_MS + 80) {
        morphing = false;
        shapeIndex = morphTo;
        nextMorphAt = now + morphEvery;
      }

      draw();

      // Sans mode "ambient", la boucle s'arrête dès que tout est immobile
      if (moving || ambient) raf = requestAnimationFrame(frame);
      else running = false;
    };

    const kick = () => {
      if (running || document.hidden || pageLocked()) return;
      running = true;
      last = performance.now();
      // Après une pause (onglet masqué, panneau ouvert), on laisse quelques secondes avant le prochain changement
      if (nextMorphAt < last) nextMorphAt = last + 3000;
      raf = requestAnimationFrame(frame);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;
      activeUntil = performance.now() + 1500;

      // Le défilement disperse les particules ; la force de rappel les rassemble ensuite
      const impulse = Math.min(Math.abs(dy), 70) * 0.18;
      if (impulse > 0.5) {
        const push = Math.sign(dy) * impulse * 0.35;
        for (let i = 0; i < n; i++) {
          const a = Math.random() * TAU;
          const m = impulse * (0.4 + Math.random());
          vx[i] += Math.cos(a) * m;
          vy[i] += Math.sin(a) * m - push;
        }
      }
      kick();
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      activeUntil = performance.now() + 1500;
      kick();
    };

    const resetPointer = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      kick();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') resetPointer(); // tactile : le doigt levé, le "curseur" disparaît
    };

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        // Sur mobile, la barre d'adresse qui se masque change la hauteur : on l'ignore
        if (window.innerWidth === w && Math.abs(window.innerHeight - h) < 150) return;
        layout(false);
        if (reduceMotion) {
          for (let i = 0; i < n; i++) {
            px[i] = homes[shapeIndex][i * 2];
            py[i] = homes[shapeIndex][i * 2 + 1];
          }
          draw();
        } else {
          kick();
        }
      });
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        running = false;
      } else {
        kick();
      }
    };

    layout(!reduceMotion);

    if (reduceMotion) {
      // Animations réduites : forme fixe, dessinée une seule fois, sans interaction
      for (let i = 0; i < n; i++) {
        px[i] = homes[shapeIndex][i * 2];
        py[i] = homes[shapeIndex][i * 2 + 1];
      }
      draw();
      window.addEventListener('resize', onResize);
      return () => {
        cancelAnimationFrame(resizeRaf);
        window.removeEventListener('resize', onResize);
      };
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('blur', resetPointer);
    document.documentElement.addEventListener('pointerleave', resetPointer);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    kick();

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      running = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('blur', resetPointer);
      document.documentElement.removeEventListener('pointerleave', resetPointer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [shapesKey, colorsKey, text, count, scale, opacity, morphEvery, ambient]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full ${className}`}
    />
  );
}

// Exemples d'utilisation :
// <ParticleBackground />                                          // réglage par défaut
// <ParticleBackground shapes={['text', 'ring']} text="FA" />      // tes initiales, puis un anneau
// <ParticleBackground shapes={['heart']} />                       // une seule forme qui ondule
// <ParticleBackground opacity={0.3} count={200} />                // encore plus discret
// <ParticleBackground ambient={false} />                          // immobile tant qu'on n'y touche pas