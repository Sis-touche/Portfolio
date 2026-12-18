import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from '../../i18n';
import BoutonViewAll from '../ui/BoutonViewAll';
import AllProjects from './AllProjects';

type ProjectCategory = 'uiux' | 'graphic' | 'dev' | 'video';

function VideoProject() {
  const { t } = useTranslation();
  const [openCategory, setOpenCategory] = useState<ProjectCategory | null>(null);

  return (
    <div className="flex flex-col items-start gap-3 p-12">
      <div className="flex flex-col items-start gap-3">
        <h2 className="font-['Ancizar_Serif_Variable'] text-4xl font-bold text-white/50 sm:text-5xl lg:text-[34px]">
          {t('video_title')} <br />
          <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text text-transparent">
            {t('video_title_hightlight')}
          </span>
        </h2>
        <p className="max-w-[520px] text-gray-100">{t('project_description')}</p>
      </div>

      <div className="flex flex-col gap-3">
        <BoutonViewAll
          view_all={t('view_all')}
          showreel={t('whatch')}
          onViewAll={() => setOpenCategory('video')}
        />
      </div>

      {/* Panneau "View all" rendu dans le body pour passer au-dessus du header */}
      {createPortal(
        <AllProjects
          category={openCategory}
          onClose={() => setOpenCategory(null)}
        />,
        document.body
      )}
    </div>
  );
}

export default VideoProject;