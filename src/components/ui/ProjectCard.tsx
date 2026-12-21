import { memo, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

interface ProjectCardProps {
  title: string;
  role: string;
  image: string;
  gradFrom?: string;
  gradTo?: string;
  link?: string;
  index?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const ProjectCard = ({
  title,
  role = '',
  image,
  gradFrom = 'from-purple-500',
  gradTo = 'to-blue-500',
  link = '#',
  index = 0,
}: ProjectCardProps) => {
  const reduceMotion = useReducedMotion();
  // Un vrai lien est nécessaire : "#" avec target="_blank" ouvrait la même page dans un nouvel onglet
  const hasLink = Boolean(link) && link !== '#';

  const cardVariants = useMemo(
    () => ({
      hidden: {
        opacity: 0,
        y: reduceMotion ? 0 : 35,
        scale: reduceMotion ? 1 : 0.97,
      },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: 0.7,
          delay: reduceMotion ? 0 : index * 0.12,
          ease: EASE,
        },
      },
    }),
    [reduceMotion, index],
  );

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -7, transition: { duration: 0.35, ease: 'easeOut' } }
      }
      className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#111014] shadow-[0_15px_40px_rgba(0,0,0,0.35)] transition-colors duration-500 hover:border-white/25"
    >
      {/* BACKGROUND IMAGE FLOUTÉE : statique (le flou n'est plus recalculé à chaque image) */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full scale-[1.15] transform-gpu object-cover opacity-60 blur-[6px]"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/10" />

        {/* SUBTLE COLOR GLOW */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradFrom} ${gradTo} opacity-[0.10]`}
        />
      </div>

      {/* IMAGE PREVIEW */}
      <div className="relative z-10 flex h-[210px] items-center justify-center overflow-hidden px-5 pt-5 sm:h-[220px] lg:h-[215px]">
        {/* IMAGE FRAME */}
        <div className="relative h-full w-full overflow-hidden rounded-t-xl border border-white/15 bg-[#25232b] shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
          {/* Zoom au survol en CSS : plus léger qu'un composant animé en JavaScript */}
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full transform-gpu object-contain object-center transition-transform duration-[600ms] ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        {/* IMAGE LIGHT EFFECT : dégradé radial, à la place d'un blur-3xl */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle,rgba(168,85,247,0.18),transparent_70%)]"
        />
      </div>

      {/* DARK CONTENT SECTION : le backdrop-blur-xl est supprimé, il floutait un fond déjà flou */}
      <div className="relative z-20 min-h-[200px] border-t border-white/[0.07] bg-[#151219]/95 p-5 sm:p-6">
        {/* PROJECT TITLE */}
        <h3 className="text-lg font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-purple-200 sm:text-xl">
          {title}
        </h3>

        {/* PROJECT DESCRIPTION */}
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-400">
          {role}
        </p>

        {/* PROJECT LINK */}
        {hasLink ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title} project`}
            className="group/link mt-4 inline-flex items-center gap-2 text-sm font-medium text-purple-300 transition-colors duration-300 hover:text-white"
          >
            View Project
            <FaArrowRight className="text-xs transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transition-none" />
          </a>
        ) : (
          <span className="mt-4 inline-flex cursor-default items-center text-sm font-medium text-white/40">
            Coming soon
          </span>
        )}
      </div>
    </motion.article>
  );
};

// memo : la carte ne se redessine que si ses propriétés changent
export default memo(ProjectCard);