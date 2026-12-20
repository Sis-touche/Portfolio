import { memo } from 'react';
import '@fontsource-variable/ancizar-serif';

import { useTranslation } from '../../i18n';

export interface Tool {
  name: string;
  logo: string;
  alt?: string;
}

interface ToolsSectionProps {
  tools: Tool[];
  title?: string;
  className?: string;
}

function ToolsSection({ tools, title, className = '' }: ToolsSectionProps) {
  const { t } = useTranslation();

  return (
    <section className={`w-full bg-transparent px-5 py-6 sm:px-8 ${className}`}>
      <div className="mx-auto flex max-w-[1450px] flex-wrap items-center justify-between gap-6 lg:gap-10">
        {/* Titre de la section */}
        <div className="flex shrink-0 items-center gap-5 border-l-2 border-[#1685E8] pl-5">
          <h2 className="font-['Ancizar_Serif_Variable'] text-xl font-bold text-[#5B399C] sm:whitespace-nowrap sm:text-2xl">
            {title || t('my_tools')}
          </h2>
        </div>

        {/* Liste des outils : pleine largeur sous le titre sur mobile/tablette,
            à côté du titre à partir de lg */}
        <ul className="flex basis-full flex-wrap items-start justify-around gap-x-8 gap-y-6 lg:flex-1 lg:basis-0">
          {tools.map((tool) => (
            <li
              key={tool.name}
              // transition-transform (et non transition-all) + transform-gpu :
              // le survol ne déclenche aucun recalcul de mise en page
              className="group flex shrink-0 transform-gpu items-center gap-3 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {/* Logo */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
                <img
                  src={tool.logo}
                  // Le nom de l'outil est affiché juste à côté : alt vide pour
                  // éviter que les lecteurs d'écran le lisent deux fois
                  alt={tool.alt ?? ''}
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full transform-gpu object-contain transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>

              {/* Nom de l'outil */}
              <span className="whitespace-nowrap text-sm font-semibold text-[#55545C] transition-colors duration-300 group-hover:text-[#8E30D6] sm:text-base">
                {tool.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// memo : la section ne se redessine que si ses propriétés changent
export default memo(ToolsSection);