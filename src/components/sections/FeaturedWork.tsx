import { motion, useReducedMotion } from 'framer-motion';

import { useTranslation } from '../../i18n';
import MySkills from '../ui/MySkills';
import ProjectCard from '../ui/ProjectCard';

import projectsData from '../../data/project.json';
import { ProjectImages } from '../../config/projectImages';

// Typage des projets
type DevProject = {
  titleKey: string;
  roleKey: string;
  gradFrom: string;
  gradTo: string;
  image: keyof typeof ProjectImages;
  link: string;
};

// Données et constantes hors du composant
const projects = (projectsData.dev as DevProject[]).slice(0, 3);

function FeaturedWork() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  return (
    <section id="dev" className="scroll-mt-24 bg-white/50 px-4 py-2">
      <div className="mx-auto max-w-7xl">
        <MySkills />

        {/* SECTION HEADER */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[3px] text-purple-400/80 sm:text-xs">
            {t('work_title')}
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#2E2833] sm:text-4xl">
            {t('work_subtitle')}{' '}
            <span className="bg-gradient-to-r from-[#A855F7] to-[#6366F1] bg-clip-text pb-1 text-transparent">
              {t('i_master')}
            </span>
          </h2>

          {/* Barre : largeur fixe, animée en scaleX (transform, sans recalcul de mise en page) */}
          <motion.div
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-4 h-[3px] w-[65px] origin-center rounded-full bg-gradient-to-r from-purple-600 to-blue-500"
          />
        </motion.div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.titleKey}
              index={index}
              title={t(project.titleKey)}
              role={t(project.roleKey)}
              image={ProjectImages[project.image]}
              gradFrom={project.gradFrom}
              gradTo={project.gradTo}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedWork;