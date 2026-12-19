import { FaArrowRight } from 'react-icons/fa';
import { useTranslation } from '../../i18n';

import data from '../../data/project.json';
import { ProjectImages } from '../../config/projectImages';


type UiuxProject = {

  id: number;
  titleKey: string;
  imageKey: keyof typeof ProjectImages;
  link: string;
};

const projects = (data.uiux as unknown as UiuxProject[]).slice(0, 4);

function LatestWork() {
  const { t } = useTranslation();

  return (
    <section id='uiux'className="relative z-10 w-full bg-transparent px-5 py-10 md:px-5 scroll-mt-40">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project) => {
          const title = t(project.titleKey);
          const isExternal = project.link && project.link !== '#';

          return (
            <a
              key={project.id}
              href={isExternal ? project.link : undefined}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={`${title} - ${t('view_project')}`}
              className={`group relative block aspect-square overflow-hidden rounded-2xl border border-white/5 bg-[#171717] shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/20 ${
                isExternal ? 'cursor-pointer' : 'cursor-default'
              }`}
            >

              {/* Image */}
              <img
                src={ProjectImages[project.imageKey]}
                alt={title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

              {/* Blur */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 border-t border-white/[0.05] bg-white/[0.04] backdrop-blur-[3px] [mask-image:linear-gradient(to_bottom,transparent,black_45%)]" />

              {/* Content */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-center justify-between p-5 md:p-6">
                <h3 className="text-xl font-medium tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1">
                  {title}
                </h3>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-purple-500 group-hover:text-white md:h-11 md:w-11">
                  <FaArrowRight className="text-sm" />
                </span>

              </div>

            </a>
          );
        })}

      </div>
    </section>
  );
}

export default LatestWork;