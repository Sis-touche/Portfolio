import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX, FiArrowUpRight, FiPlay } from 'react-icons/fi';
import { useSelector } from 'react-redux';

import { useTranslation } from '../../i18n';
import data from '../../data/project.json';
import { ProjectImages } from '../../config/projectImages';
import { selectAllVideoProjects } from '../../slice/videoSlice';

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
  link:string;
};

const uiuxProjects = data.uiux as unknown as UiuxProject[];
const graphicProjects = data.graphic as unknown as GraphicItem[];
const devProjects = data.dev as unknown as DevProject[];

const titles: Record<ProjectCategory, string> = {
  uiux: 'UI / UX Design',
  graphic: 'Graphic Design',
  dev: 'Development',
  video: 'Video Editing',
};

const pad = (n: number) => String(n).padStart(2, '0');

// Verre : fond noir transparent + flou de l'arrière-plan
const glass =
  'border border-white/10 bg-black/30 backdrop-blur-md transition duration-300 hover:border-white/25 hover:bg-black/40';

const pill =
  'inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white/70 backdrop-blur-md';

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function AllProjects({ category, onClose }: Props) {
  const { t } = useTranslation();
  const videoProjects = useSelector(selectAllVideoProjects);

  // Bloque le scroll + fermeture avec Échap
  useEffect(() => {
    if (!category) return;

    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [category, onClose]);

  const counts: Record<ProjectCategory, number> = {
    uiux: uiuxProjects.length,
    graphic: graphicProjects.length,
    dev: devProjects.length,
    video: videoProjects.length,
  };

  return (
    <AnimatePresence>
      {category && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={titles[category]}
          className="fixed inset-0 z-[100] flex justify-end bg-black/50 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* PANNEAU */}
          <motion.div
            className="relative flex h-full w-full flex-col overflow-hidden bg-black/40 backdrop-blur-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl md:px-8">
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
                onClick={onClose}
                aria-label="Close gallery"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition duration-300 hover:rotate-90 hover:border-purple-400 hover:bg-purple-500"
              >
                <FiX size={18} />
              </button>
            </header>

            {/* CONTENU */}
            <div className="flex-1 overflow-y-auto px-4 py-8 md:px-8 lg:px-12">
              <div className="mx-auto max-w-6xl">
                {/* INTRO */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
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
                      const isExternal = project.link !== '#';

                      return (
                        <motion.a
                          key={project.id}
                          href={project.link}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noreferrer' : undefined}
                          onClick={(e) => {
                            if (!isExternal) e.preventDefault();
                          }}
                          variants={itemVariants}
                          initial="hidden"
                          whileInView="visible"
                          whileHover={{ y: -4 }}
                          viewport={{ once: true, amount: 0.15 }}
                          className={`group block rounded-2xl p-2 ${glass} ${
                            isExternal ? 'cursor-pointer' : 'cursor-default'
                          }`}
                        >
                          <div className="relative overflow-hidden rounded-xl">
                            <img
                              src={ProjectImages[project.imageKey]}
                              alt={t(project.titleKey)}
                              loading="lazy"
                              className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                            <span className={`${pill} absolute left-3 top-3`}>
                              {isExternal ? 'Case study' : 'Coming soon'}
                            </span>

                            {isExternal && (
                              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                                <FiArrowUpRight size={16} />
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between px-1.5 pb-1 pt-3">
                            <h3 className="text-sm font-semibold text-white md:text-base">
                              {t(project.titleKey)}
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
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        whileHover={{ y: -4 }}
                        viewport={{ once: true, amount: 0.15 }}
                        className={`group rounded-2xl p-2 ${glass}`}
                      >
                        <div className="flex min-h-[340px] items-center justify-center overflow-hidden rounded-xl bg-white/5 p-8">
                          <img
                            src={ProjectImages[project.photo]}
                            alt={project.alt}
                            loading="lazy"
                            className="w-[clamp(180px,25vw,280px)] object-contain drop-shadow-2xl transition duration-700 group-hover:scale-105"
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
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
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
                            className="relative w-full max-w-md rounded-xl border border-white/20 object-cover shadow-2xl transition duration-700 group-hover:scale-105"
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
                              className="mt-5 flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white transition duration-300 hover:border-purple-400 hover:bg-purple-500 group-hover:border-purple-400 group-hover:bg-purple-500"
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
                {category === 'video' && videoProjects.length > 0 && (
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {videoProjects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        className={`overflow-hidden rounded-2xl p-2 ${glass}`}
                      >
                        <video
                          src={project.video}
                          controls
                          poster={project.thumbnail}
                          preload="metadata"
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
                {category === 'video' && videoProjects.length === 0 && (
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AllProjects;