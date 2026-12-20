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

// Classes communes de la carte. On anime uniquement transform et border-color
// (et non "all"), pour ne pas déclencher de recalculs inutiles.
const CARD_CLASS =
  'group relative block aspect-square overflow-hidden rounded-2xl border border-white/5 bg-[#171717] shadow-xl transition-[transform,border-color] duration-500 hover:-translate-y-2 hover:border-white/20';

function CardContent({ title, src }: { title: string; src: string }) {
  return (
    <>
      {/* Image (le titre est déjà lu dans le h3, donc alt vide) */}
      <img
        src={src}
        alt=""
        width={600}
        height={600}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full transform-gpu object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

      {/* Flou du bas : coûteux à dessiner, donc réservé aux écrans md et plus */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 hidden h-28 border-t border-white/[0.05] bg-white/[0.04] backdrop-blur-[3px] [mask-image:linear-gradient(to_bottom,transparent,black_45%)] md:block" />

      {/* Contenu */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-center justify-between gap-3 p-5 md:p-6">
        <h3 className="line-clamp-2 min-w-0 text-xl font-medium tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1">
          {title}
        </h3>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black transition-[transform,background-color,color] duration-300 group-hover:rotate-[-45deg] group-hover:bg-purple-500 group-hover:text-white md:h-11 md:w-11">
          <FaArrowRight className="text-sm" />
        </span>
      </div>
    </>
  );
}

function LatestWork() {
  const { t } = useTranslation();

  return (
    <section
      id="uiux"
      className="relative z-10 w-full scroll-mt-40 bg-transparent px-0 py-10 md:px-5"
    >
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project) => {
          const title = t(project.titleKey);
          const isExternal = Boolean(project.link) && project.link !== '#';
          const content = (
            <CardContent title={title} src={ProjectImages[project.imageKey]} />
          );

          // Lien réel seulement s'il y a une vraie URL : sinon un <div>,
          // pour ne pas avoir un <a> sans destination (mauvais pour l'accessibilité)
          return isExternal ? (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} - ${t('view_project')}`}
              className={`${CARD_CLASS} cursor-pointer`}
            >
              {content}
            </a>
          ) : (
            <div key={project.id} className={`${CARD_CLASS} cursor-default`}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default LatestWork;