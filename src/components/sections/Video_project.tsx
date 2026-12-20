import { lazy, Suspense, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import '@fontsource-variable/ancizar-serif';

import { useTranslation } from '../../i18n';
import BoutonViewAll from '../ui/BoutonViewAll';

// Le panneau n'est téléchargé que lorsque l'utilisateur s'approche du bouton ou l'ouvre
const loadAllProjects = () => import('./AllProjects');
const AllProjects = lazy(loadAllProjects);

type ProjectCategory = 'uiux' | 'graphic' | 'dev' | 'video';

function VideoProject() {
  const { t } = useTranslation();
  const [openCategory, setOpenCategory] = useState<ProjectCategory | null>(null);
  // Reste à true après la première ouverture, pour conserver l'animation de fermeture
  const [hasOpened, setHasOpened] = useState(false);

  const handleOpen = useCallback(() => {
    setHasOpened(true);
    setOpenCategory('video');
  }, []);

  const handleClose = useCallback(() => setOpenCategory(null), []);

  return (
    <div className="flex flex-col items-start gap-3 p-6 sm:p-8 md:p-6 lg:p-12">
      <div className="flex flex-col items-start gap-3">
        <h2 className="font-['Ancizar_Serif_Variable'] text-3xl font-bold leading-tight text-white/50 sm:text-4xl lg:text-[34px]">
          {t('video_title')} <br />
          <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text pb-1 text-transparent">
            {t('video_title_hightlight')}
          </span>
        </h2>
        <p className="max-w-[520px] text-gray-100">{t('project_description')}</p>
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

      {/* Panneau "View all" rendu dans le body (au-dessus du header et hors des
          conteneurs animés), monté seulement après la première ouverture */}
      {hasOpened &&
        createPortal(
          <Suspense fallback={null}>
            <AllProjects category={openCategory} onClose={handleClose} />
          </Suspense>,
          document.body,
        )}
    </div>
  );
}

export default VideoProject;