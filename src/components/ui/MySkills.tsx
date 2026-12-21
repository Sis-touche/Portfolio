import { motion, MotionConfig, type Variants } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FaCss3Alt } from 'react-icons/fa';
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiGit,
} from 'react-icons/si';

import { useTranslation } from '../../i18n';

interface Skill {
  name: string;
  level: number;
  icon: IconType;
  color: string;
}

// Données et animations hors du composant : créées une seule fois
const skills: Skill[][] = [
  [
    { name: 'HTML', level: 95, icon: SiHtml5, color: '#E44D26' },
    { name: 'CSS', level: 90, icon: FaCss3Alt, color: '#1572B6' },
    { name: 'JavaScript', level: 90, icon: SiJavascript, color: '#F7DF1E' },
  ],
  [
    { name: 'React.js', level: 85, icon: SiReact, color: '#61DAFB' },
    // Blanc sur fond clair = icône invisible : remplacé par un noir doux
    { name: 'Next.js', level: 80, icon: SiNextdotjs, color: '#111111' },
    { name: 'TypeScript', level: 85, icon: SiTypescript, color: '#3178C6' },
  ],
  [
    { name: 'Node.js', level: 80, icon: SiNodedotjs, color: '#68A063' },
    { name: 'Tailwind CSS', level: 90, icon: SiTailwindcss, color: '#38BDF8' },
    { name: 'Git', level: 85, icon: SiGit, color: '#F05032' },
  ],
];

const EASE = [0.22, 1, 0.36, 1] as const;

// Un seul observateur de scroll (le conteneur) pilote toutes les animations
// des enfants : variants hérités, au lieu d'un observateur par barre et par pourcentage.
const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

// La barre a sa largeur finale (style) et "glisse" depuis la gauche :
// l'animation est un transform (GPU) et non un changement de largeur (recalcul de mise en page).
const barVariants: Variants = {
  hidden: { x: '-100%' },
  visible: { x: 0, transition: { duration: 1.3, delay: 0.25, ease: EASE } },
};

const percentVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4 } },
};

function MySkills() {
  const { t } = useTranslation();

  return (
    // reducedMotion="user" : les mouvements (x, y, scale) sont coupés automatiquement
    // pour les personnes qui ont désactivé les animations dans leur système
    <MotionConfig reducedMotion="user">
      <section className="w-full overflow-hidden bg-transparent px-0 py-12 sm:px-4 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="mb-12 text-center"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[3px] text-purple-400/80 sm:text-xs">
              {t('my_skills')}
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#2E2833] sm:text-4xl">
              {t('technologies')}{' '}
              <span className="bg-gradient-to-r from-[#A855F7] to-[#6366F1] bg-clip-text pb-1 text-transparent">
                {t('i_master')}
              </span>
            </h2>

            {/* Barre : largeur fixe, animée en scaleX (transform) */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mx-auto mt-4 h-[3px] w-[65px] origin-center rounded-full bg-gradient-to-r from-purple-600 to-blue-500"
            />
          </motion.div>

          {/* Skills grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10"
          >
            {skills.map((column, columnIndex) => (
              <div key={columnIndex} className="flex flex-col gap-7">
                {column.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <motion.div
                      key={skill.name}
                      variants={itemVariants}
                      whileHover={{ y: -3 }}
                      className="group w-full"
                    >
                      {/* Skill header */}
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon
                            size={19}
                            color={skill.color}
                            aria-hidden="true"
                            className="shrink-0 transform-gpu transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          />

                          <span className="text-sm font-semibold text-[#2E2833] sm:text-base">
                            {skill.name}
                          </span>
                        </div>

                        <motion.span
                          variants={percentVariants}
                          className="text-xs font-semibold tabular-nums text-gray-400 sm:text-sm"
                        >
                          {skill.level}%
                        </motion.span>
                      </div>

                      {/* Progress bar */}
                      <div
                        role="progressbar"
                        aria-label={skill.name}
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-[6px] w-full overflow-hidden rounded-full bg-[#29252E]"
                      >
                        <motion.div
                          variants={barVariants}
                          style={{ width: `${skill.level}%` }}
                          className="relative h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#9333EA] will-change-transform"
                        >
                          {/* Reflet : dégradé simple, à la place d'un flou (blur) coûteux */}
                          <div className="absolute right-0 top-0 h-full w-5 bg-gradient-to-l from-white/30 to-transparent" />
                        </motion.div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default MySkills;