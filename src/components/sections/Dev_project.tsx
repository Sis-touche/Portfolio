import { useState } from 'react';
import { useTranslation } from '../../i18n';
import boite from '../../assets/boite.png';
import BoutonViewAll from '../ui/BoutonViewAll';
import AllProjects from './AllProjects'; // adapte le chemin si besoin

type ProjectCategory = 'uiux' | 'graphic' | 'dev' | 'video';

function DevProject() {
  const { t } = useTranslation();
  const [openCategory, setOpenCategory] = useState<ProjectCategory | null>(null);

  return (
    <div className="flex items-center justify-between p-4">
      <div className="relative flex flex-col items-start">
        <h2 className="absolute font-['Ancizar_Serif_Variable'] text-4xl font-bold text-[#2E2833] sm:text-5xl lg:text-[34px]">
          {t('title_dev_project')}{' '}
          <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text text-transparent">
            {t('title_dev_project_hightkight')}
          </span>
        </h2>
        <img src={boite} alt="" className="aspect-[25/25] inset-0" />
        <p className="max-w-[520px]">{t('project_description')}</p>
      </div>

      <div className="flex flex-col gap-3">
        {/* bouton droite */}
        <BoutonViewAll
          view_all={t('view_all')}
          showreel={t('whatch')}
          onViewAll={() => setOpenCategory('dev')}
        />
      </div>

      {/* Panneau "View all" : s'affiche quand category n'est pas null */}
      <AllProjects
        category={openCategory}
        onClose={() => setOpenCategory(null)}
      />
    </div>
  );
}

export default DevProject;