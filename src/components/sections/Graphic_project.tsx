import { lazy, Suspense, useCallback, useState } from 'react';
import '@fontsource-variable/ancizar-serif';

import { useTranslation } from '../../i18n';
import boite from '../../assets/boite.png';
import BoutonViewAll from '../ui/BoutonViewAll';

// Le panneau n'est téléchargé que lorsque l'utilisateur s'approche du bouton ou l'ouvre
const loadAllProjects = () => import('./AllProjects');
const AllProjects = lazy(loadAllProjects);

type ProjectCategory = 'uiux' | 'graphic' | 'dev' | 'video';

function GraphicProject() {
  const { t } = useTranslation();
  const [openCategory, setOpenCategory] = useState<ProjectCategory | null>(null);
  // Reste à true après la première ouverture, pour conserver l'animation de fermeture
  const [hasOpened, setHasOpened] = useState(false);

  const handleOpen = useCallback(() => {
    setHasOpened(true);
    setOpenCategory('graphic');
  }, []);

  const handleClose = useCallback(() => setOpenCategory(null), []);

  return (
    <div className="flex flex-col items-start p-4">
      <div className="flex flex-col items-start">
        <h2 className="font-['Ancizar_Serif_Variable'] text-3xl font-bold leading-tight text-[#2E2833] sm:text-4xl lg:text-[34px]">
          {t('graphic_title')} <br />
          <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text pb-1 text-transparent">
            {t('graphic_title_hightlight')}
          </span>
        </h2>

        <img
          src={boite}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="aspect-square h-auto max-w-full"
        />

        <p className="max-w-[520px]">{t('project_description')}</p>
      </div>

      {/* Précharge le panneau dès que l'utilisateur s'approche du bouton */}
      <div
        className="flex flex-col gap-3"
        onPointerEnter={loadAllProjects}
        onFocus={loadAllProjects}
        onTouchStart={loadAllProjects}
      >
        <BoutonViewAll
          view_all={t('view_all')}
          showreel={t('whatch')}
          onViewAll={handleOpen}
        />
      </div>

      {/* Panneau "View all" : monté seulement après la première ouverture */}
      {hasOpened && (
        <Suspense fallback={null}>
          <AllProjects category={openCategory} onClose={handleClose} />
        </Suspense>
      )}
    </div>
  );
}

export default GraphicProject;