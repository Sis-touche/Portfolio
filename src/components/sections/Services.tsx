import { LuPenTool } from 'react-icons/lu';
import { FaCode } from 'react-icons/fa';
import { RiPencilAiFill } from 'react-icons/ri';
import { GoVideo } from 'react-icons/go';

import { useTranslation } from '../../i18n';
import ServiceCard from '../ui/ServiceCard';

// Données statiques définies hors du composant : créées une seule fois,
// et non recréées à chaque rendu.
const services = [
  {
    icon: <LuPenTool size={25} />,
    titleKey: 'services_ui_ux',
    descKey: 'services_ui_ux_desc',
    target: '#uiux',
  },
  {
    icon: <FaCode size={25} />,
    titleKey: 'services_dev',
    descKey: 'services_dev_desc',
    target: '#dev',
  },
  {
    icon: <RiPencilAiFill size={25} />,
    titleKey: 'services_graphic',
    descKey: 'services_graphic_desc',
    target: '#graphic',
  },
  {
    icon: <GoVideo size={25} />,
    titleKey: 'services_video',
    descKey: 'services_video_desc',
    target: '#video',
  },
];

const Services = () => {
  const { t } = useTranslation();

  return (
    <section>
      <div className="mx-auto grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <ServiceCard
            key={s.titleKey}
            icon={s.icon}
            title={t(s.titleKey)}
            desc={t(s.descKey)}
            onClick={s.target}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;