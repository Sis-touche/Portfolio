import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiX, FiArrowUpRight, FiPlay } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';

import { useTranslation } from '../../i18n';
import data from '../../data/project.json';
import { ProjectImages, getProjectImage } from '../../config/projectImages';
import {
  selectAllVideoProjects,
  setVideoProjects,
  type VideoProject,
} from '../../slice/videoSlice';

type ProjectCategory = 'uiux' | 'graphic' | 'dev' | 'video';

type Props = {
  category: ProjectCategory | null;
  onClose: () => void;
};

type UiuxProject = {
  id: number;
  titleKey: string;
  imageKey: keyof typeof ProjectImages;
  link: string;
};

type GraphicItem = {
  id: string;
  alt: string;
  photo: keyof typeof ProjectImages;
};

type DevProject = {
  titleKey: string;
  roleKey: string;
  gradFrom: string;
  gradTo: string;
  image: keyof typeof ProjectImages;
  link: string;
};

type LightboxImage = { src: string; alt: string } | null;

const uiuxProjects = data.uiux as unknown as UiuxProject[];
const graphicProjects = data.graphic as unknown as GraphicItem[];
const devProjects = data.dev as unknown as DevProject[];
const rawVideoProjects = data.video as VideoProject[];

const titles: Record<ProjectCategory, string> = {
  uiux: 'UI / UX Design',
  graphic: 'Graphic Design',
  dev: 'Development',
  video: 'Video Editing',
};

const pad = (n: number) => String(n).padStart(2, '0');

// Carte : le flou (backdrop-blur) par carte est supprimé car il est très coûteux
// à dessiner et quasi invisible sur un fond déjà sombre.
const glass =
  'border border-white/10 bg-white/[0.06] transition-[border-color,background-color] duration-300 hover:border-white/25 hover:bg-white/10';

const pill =
  'inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white/70';

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* ------------------------------------------------------------------ */
/* Bouton "retour" du navigateur / du téléphone                        */
/* ------------------------------------------------------------------ */

const MODAL_KEY = '__modal';

/**
 * Quand `active` passe à true, ajoute une entrée dans l'historique.
 * Le bouton retour retire cette entrée et appelle `onBack` : la modale se
 * ferme au lieu de quitter le site.
 * La fonction retournée est à utiliser pour TOUTE fermeture (croix, Échap,
 * clic sur le fond) afin de garder l'historique cohérent.
 */
function useHistoryBack(active: boolean, onBack: () => void) {
  const token = useRef<string | null>(null);
  const onBackRef = useRef(onBack);

  useEffect(() => {
    onBackRef.current = onBack;
  });

  useEffect(() => {
    if (!active) {
      token.current = null;
      return undefined;
    }

    // Une seule entrée par ouverture (évite le doublon du mode StrictMode)
    if (!token.current) {
      token.current = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      window.history.pushState(
        { ...window.history.state, [MODAL_KEY]: token.current },
        '',
      );
    }

    const handlePop = () => {
      const current = token.current;
      if (!current) return;
      // Si notre entrée est toujours la courante, c'est une entrée plus récente
      // (ex. la lightbox) qui vient d'être retirée : on ne ferme rien ici.
      if (window.history.state?.[MODAL_KEY] === current) return;
      token.current = null;
      onBackRef.current();
    };

    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, [active]);

  return useCallback(() => {
    if (token.current) window.history.back(); // déclenche popstate puis onBack
    else onBackRef.current();
  }, []);
}

/* ------------------------------------------------------------------ */
/* Composant                                                           */
/* ------------------------------------------------------------------ */

function AllProjects({ category, onClose }: Props) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const videoProjects = useSelector(selectAllVideoProjects);
  const dispatch = useDispatch();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Image affichée en grand écran (graphic uniquement)
  const [lightbox, setLightbox] = useState<LightboxImage>(null);

  const handleLightboxBack = useCallback(() => setLightbox(null), []);
  const closePanel = useHistoryBack(Boolean(category), onClose);
  const closeLightbox = useHistoryBack(Boolean(lightbox), handleLightboxBack);

  const openLightbox = (src: string, alt: string) => setLightbox({ src, alt });

  useEffect(() => {
    dispatch(setVideoProjects(rawVideoProjects));
  }, [dispatch]);

  // Le panneau est maintenant monté à la première ouverture : le store peut
  // être encore vide au premier rendu, on utilise donc les données brutes en secours.
  const videoList = videoProjects.length > 0 ? videoProjects : rawVideoProjects;

  // Bloque le scroll de la page + Échap (ferme d'abord l'image, puis le panneau)
  useEffect(() => {
    if (!category) return undefined;

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightbox) closeLightbox();
      else closePanel();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [category, lightbox, closeLightbox, closePanel]);

  const counts: Record<ProjectCategory, number> = {
    uiux: uiuxProjects.length,
    graphic: graphicProjects.length,
    dev: devProjects.length,
    video: videoList.length,
  };

  // Apparition des cartes au scroll (désactivée si animations réduites)
  const reveal = {
    variants: itemVariants,
    initial: reduce ? (false as const) : ('hidden' as const),
    whileInView: 'visible' as const,
    viewport: { once: true, amount: 0.15 },
  };

  return (
    <AnimatePresence>
      {category && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={titles[category]}
          // Plus de flou ici : le panneau recouvre tout l'écran, il était invisible
          className="fixed inset-0 z-[100] flex justify-end bg-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closePanel}
        >
          {/* PANNEAU */}
          <motion.div
            // Mobile : fond quasi opaque (rapide à dessiner).
            // Écrans md+ : effet verre conservé.
            className="relative flex h-full w-full flex-col overflow-hidden bg-neutral-950/95 will-change-transform md:bg-black/55 md:backdrop-blur-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <header className="z-20 flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-3 md:px-8">
              <div>
                <p className="mb-0.5 text-[10px] uppercase tracking-[0.25em] text-white/50">
                  My Portfolio
                </p>

                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold text-white md:text-2xl">
                    {titles[category]}
                    <span className="text-purple-400">.</span>
                  </h2>
                  <span className={pill}>{pad(counts[category])} projects</span>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closePanel}
                aria-label="Close gallery"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-[transform,border-color,background-color] duration-300 hover:rotate-90 hover:border-purple-400 hover:bg-purple-500"
              >
                <FiX size={18} />
              </button>
            </header>

            {/* CONTENU */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-8 md:px-8 lg:px-12">
              <div className="mx-auto max-w-6xl">
                {/* INTRO */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mb-8 max-w-xl"
                >
                  <p className="text-xs leading-6 text-white/60 md:text-sm">
                    Explore my creative work, experiments and projects.
                    Each project represents a different part of my journey.
                  </p>
                </motion.div>

                {/* UI / UX */}
                {category === 'uiux' && (
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {uiuxProjects.map((project, index) => {
                      const isExternal = Boolean(project.link) && project.link !== '#';
                      const title = t(project.titleKey);

                      return (
                        <motion.a
                          key={project.id}
                          href={isExternal ? project.link : undefined}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          {...reveal}
                          whileHover={{ y: -4 }}
                          className={`group block rounded-2xl p-2 ${glass} ${
                            isExternal ? 'cursor-pointer' : 'cursor-default'
                          }`}
                        >
                          <div className="relative overflow-hidden rounded-xl">
                            <img
                              src={ProjectImages[project.imageKey]}
                              alt={title}
                              width={800}
                              height={600}
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="aspect-[4/3] w-full transform-gpu object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                            <span className={`${pill} absolute left-3 top-3`}>
                              {isExternal ? 'Case study' : 'Coming soon'}
                            </span>

                            {isExternal && (
                              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/25 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                <FiArrowUpRight size={16} />
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between px-1.5 pb-1 pt-3">
                            <h3 className="text-sm font-semibold text-white md:text-base">
                              {title}
                            </h3>
                            <span className="font-mono text-xs text-white/40">
                              {pad(index + 1)}
                            </span>
                          </div>
                        </motion.a>
                      );
                    })}
                  </div>
                )}

                {/* GRAPHIC DESIGN */}
                {category === 'graphic' && (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {graphicProjects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        {...reveal}
                        whileHover={{ y: -4 }}
                        className={`group rounded-2xl p-2 ${glass}`}
                      >
                        <div
                          role="button"
                          tabIndex={0}
                          aria-label={`Agrandir ${project.alt}`}
                          onClick={() =>
                            openLightbox(ProjectImages[project.photo], project.alt)
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openLightbox(ProjectImages[project.photo], project.alt);
                            }
                          }}
                          className="flex min-h-[340px] cursor-zoom-in items-center justify-center overflow-hidden rounded-xl bg-white/5 p-8"
                        >
                          <img
                            src={ProjectImages[project.photo]}
                            alt={project.alt}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="w-[clamp(180px,25vw,280px)] transform-gpu object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex items-center justify-between px-1.5 pb-1 pt-3">
                          <h3 className="text-sm font-semibold text-white">
                            {project.alt}
                          </h3>
                          <span className="font-mono text-xs text-white/40">
                            {pad(index + 1)}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* DEVELOPMENT */}
                {category === 'dev' && (
                  <div className="grid grid-cols-1 gap-6">
                    {devProjects.map((project, index) => (
                      <motion.div
                        key={project.titleKey}
                        {...reveal}
                        className={`group grid overflow-hidden rounded-2xl md:grid-cols-2 ${glass}`}
                      >
                        <div
                          className={`relative flex min-h-[300px] items-center justify-center bg-gradient-to-br ${project.gradFrom} ${project.gradTo} p-8`}
                        >
                          <div className="absolute inset-0 bg-black/10" />
                          <img
                            src={ProjectImages[project.image]}
                            alt={t(project.titleKey)}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="relative w-full max-w-md transform-gpu rounded-xl border border-white/20 object-cover shadow-2xl transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex flex-col justify-center p-5 md:p-8">
                          <span className={`${pill} mb-4 w-fit`}>
                            Project {pad(index + 1)}
                          </span>

                          <h3 className="mb-2 text-lg font-bold text-white md:text-xl">
                            {t(project.titleKey)}
                          </h3>

                          <p className="text-xs text-white/60 md:text-sm">
                            {t(project.roleKey)}
                          </p>

                          {project.link && project.link !== '#' ? (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${t(project.titleKey)} - Explore project`}
                              className="mt-5 flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white transition-[border-color,background-color] duration-300 hover:border-purple-400 hover:bg-purple-500 group-hover:border-purple-400 group-hover:bg-purple-500"
                            >
                              Explore project
                              <FiArrowUpRight size={14} />
                            </a>
                          ) : (
                            <span className="mt-5 flex w-fit cursor-default items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/40">
                              Coming soon
                            </span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* VIDEO */}
                {category === 'video' && videoList.length > 0 && (
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {videoList.map((project, index) => (
                      <motion.div
                        key={project.id}
                        {...reveal}
                        className={`overflow-hidden rounded-2xl p-2 ${glass}`}
                      >
                        {/* preload="none" : la vidéo ne se télécharge qu'au clic sur lecture */}
                        <video
                          src={getProjectImage(project.video)}
                          poster={getProjectImage(project.thumbnail)}
                          controls
                          playsInline
                          preload="none"
                          className="aspect-video w-full rounded-xl bg-black object-cover"
                        />

                        <div className="flex items-center justify-between px-1.5 pb-1 pt-3">
                          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                            <FiPlay className="text-purple-400" size={13} />
                            {project.title}
                          </h3>
                          <span className="font-mono text-xs text-white/40">
                            {pad(index + 1)}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* VIDEO - ÉTAT VIDE */}
                {category === 'video' && videoList.length === 0 && (
                  <div
                    className={`flex min-h-[240px] flex-col items-center justify-center rounded-2xl text-center ${glass}`}
                  >
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white">
                      <FiPlay size={18} />
                    </span>
                    <h3 className="text-lg font-bold text-white">Coming soon.</h3>
                    <p className="mt-2 text-xs text-white/60 md:text-sm">
                      New video projects will be available soon.
                    </p>
                  </div>
                )}

                <div className="mt-14 border-t border-white/10 py-6 text-center text-xs text-white/40">
                  Thanks for exploring my work.
                </div>
              </div>
            </div>

            {/* LIGHTBOX (graphic) */}
            <AnimatePresence>
              {lightbox && category === 'graphic' && (
                <motion.div
                  key="lightbox"
                  role="dialog"
                  aria-modal="true"
                  aria-label={lightbox.alt}
                  className="fixed inset-0 z-[110] flex cursor-zoom-out items-center justify-center bg-black/90 p-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={closeLightbox}
                >
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Fermer l'image"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-[transform,border-color,background-color] duration-300 hover:rotate-90 hover:border-purple-400 hover:bg-purple-500"
                  >
                    <FiX size={20} />
                  </button>

                  <motion.img
                    src={lightbox.src}
                    alt={lightbox.alt}
                    decoding="async"
                    className="max-h-[90vh] max-w-[95vw] cursor-default rounded-xl object-contain shadow-2xl"
                    initial={reduce ? false : { scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => e.stopPropagation()}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AllProjects;