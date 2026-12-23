import {
  lazy,
  Suspense,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { TbPointFilled } from 'react-icons/tb';
import { FaArrowRight, FaRegCalendarAlt } from 'react-icons/fa';
import { MdEmojiEvents, MdLayers } from 'react-icons/md';
import '@fontsource-variable/ancizar-serif';

import { useTranslation } from '../../i18n';
import icons_lecture from '../../assets/Icon.png';
import me from '../../assets/me.webp';

import Icons_gradient from '../ui/Icons_gradient';
import { Counter } from '../../config/AnimatedComponents';
import CVViewer from '../layout/CVViewer';
import { BsArrowRight } from 'react-icons/bs';

// La modale (et EmailJS) n'est chargée qu'au besoin : bundle initial plus léger
const ContactModal = lazy(() => import('../layout/ContactModal'));
const preloadContactModal = () => {
  void import('../layout/ContactModal');
};

const stats = [
  { icon: <FaRegCalendarAlt size={20} />, value: 2, suffix: '', labelKey: 'stat_years' },
  { icon: <MdLayers size={25} />, value: 10, suffix: '+', labelKey: 'stat_projects' },
  { icon: <MdEmojiEvents size={25} />, value: 98, suffix: '%', labelKey: 'stat_clients' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Variants ---------- */

// Conteneur : orchestre l'apparition des enfants
const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

// Chaque élément : fondu + montée
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

// Titre : apparition ligne par ligne avec masque
const lineMask: Variants = {
  hidden: { y: '110%' },
  visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
};

// Image : révélation par clip-path + léger zoom
const imageReveal: Variants = {
  hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0 round 24px)', scale: 1.1 },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0 round 24px)',
    scale: 1,
    transition: { duration: 1, ease: EASE, delay: 0.15 },
  },
};

// Séparateur des stats qui se dessine
const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1, ease: EASE, delay: 0.9 } },
};

/* ---------- Hero ---------- */

function Hero() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Animations réduites : tout s'affiche directement, sans état initial caché
  const initial = reduceMotion ? false : 'hidden';

  // Parallax de la photo selon la souris
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 80, damping: 18 });
  const smoothY = useSpring(my, { stiffness: 80, damping: 18 });
  const imgX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const imgY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Souris uniquement : inutile sur écran tactile
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="home"
      className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-5"
    >
      {/* GAUCHE */}
      <motion.div
        variants={container}
        initial={initial}
        animate="visible"
        className="mt-10 flex w-full max-w-[620px] flex-col items-start gap-5"
      >
        {/* badge */}
        <motion.div
          variants={fadeUp}
          className="flex w-fit items-center gap-2 rounded-full bg-[#2E2833]/50 px-[14px] py-1"
        >
          <motion.span
            animate={reduceMotion ? undefined : { scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex"
          >
            <TbPointFilled className="h-8 w-8 text-blue-600" />
          </motion.span>
          <span className="font-medium text-[#E7E0ED]">{t('hero_available')}</span>
        </motion.div>

        {/* titre */}
        <div className="flex flex-col gap-4">
          <h1 className="font-['Ancizar_Serif_Variable'] text-4xl font-bold leading-none text-[#2E2833] sm:text-5xl lg:text-[54px]">
            <span className="block overflow-hidden pb-1">
              <motion.span variants={lineMask} className="block">
                {t('hero_title_1')}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                variants={lineMask}
                className="block bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text italic text-transparent"
              >
                {t('hero_title_highlight')}
              </motion.span>
            </span>
          </h1>

          <motion.p variants={fadeUp} className="max-w-[520px]">
            {t('hero_description')}
          </motion.p>
        </div>

        {/* boutons */}
        <motion.div variants={fadeUp} className="flex flex-wrap items-start gap-4">
          <motion.div
            // initial={{ opacity: 0, y: 20 }}
            // whileInView={{ opacity: 1, y: 0 }}
            // transition={{ duration: 0.6, ease: 'easeOut' }}
            // viewport={{ once: true }}
            // whileHover={{ y: -3, scale: 1.03 }}
            // whileTap={{ scale: 0.96 }}
            onMouseEnter={preloadContactModal}
            onFocus={preloadContactModal}
            onTouchStart={preloadContactModal}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          >
            <CVViewer
              trigger={
                <>
                  {t('about_button')}

                  <BsArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  />
                </>
              }
            />
          </motion.div>

          <motion.button
            onClick={() => setIsContactOpen(true)}
            // Précharge la modale dès que l'utilisateur s'approche du bouton
            onMouseEnter={preloadContactModal}
            onFocus={preloadContactModal}
            onTouchStart={preloadContactModal}
            type="button"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className="group flex items-center gap-3 rounded-full bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED] px-6 py-3 text-[14px] font-semibold text-white shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/40"
          >
            <span>{t('hero_hire_me')}</span>
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className="flex items-center gap-3 rounded-full border border-[#2E2833] bg-[#2E2833] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#f1f5f9] hover:text-[#2E2833]"
          >
            <img src={icons_lecture} alt="" aria-hidden="true" decoding="async" />
            <span>{t('hero_watch_intro')}</span>
          </motion.button>
        </motion.div>

        {/* statistiques */}
        <motion.div variants={fadeUp} className="w-full max-w-[600px] pt-5">
          {/* ligne qui se dessine */}
          <motion.div
            variants={lineGrow}
            style={{ originX: 0 }}
            className="mb-5 h-px w-full bg-gray-500"
          />

          <div className="grid grid-cols-3 divide-x divide-gray-500">
            {stats.map(({ icon, value, suffix, labelKey }, i) => (
              <motion.div
                key={labelKey}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 1 + i * 0.12 }}
                // Mobile : icône au-dessus du texte ; à partir de sm : côte à côte
                className="flex flex-col items-center justify-center gap-1 px-1 text-center sm:flex-row sm:gap-2 sm:px-2 sm:text-left"
              >
                <Icons_gradient icon={icon} />
                <div className="leading-6">
                  <p className="text-[24px] font-bold">
                    <Counter value={value} suffix={suffix} delay={1} />
                  </p>
                  <p className="text-[13px] font-medium">{t(labelKey)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* DROITE */}
      <motion.div
        variants={imageReveal}
        initial={initial}
        animate="visible"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        style={{ perspective: 1000 }}
        className="aspect-[700/547] w-full max-w-[700px] overflow-hidden rounded-3xl lg:justify-self-end"
      >
        <motion.img
          src={me}
          alt="Profile"
          width={700}
          height={547}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          draggable={false}
          style={
            reduceMotion
              ? undefined
              : { x: imgX, y: imgY, rotateX, rotateY, scale: 1.06 }
          }
          className="h-full w-full object-cover will-change-transform"
        />
      </motion.div>

      {/* Modale : montée uniquement quand elle est ouverte */}
      {isContactOpen && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
          />
        </Suspense>
      )}
    </section>
  );
}

export default Hero;