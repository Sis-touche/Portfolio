import { LuPenTool } from 'react-icons/lu';
import { useTranslation } from '../../i18n';
import ServiceCard from '../ui/ServiceCard';
import { FaCode } from 'react-icons/fa';
import { RiPencilAiFill } from 'react-icons/ri';
import { GoVideo } from 'react-icons/go';

const services = [
  {
    icon: <LuPenTool size={25} />,
    titleKey: 'services_ui_ux',
    descKey: 'services_ui_ux_desc',
    onclick:"#uiux"
    
  },
  {
    icon: <FaCode size={25}/>,
    titleKey: 'services_dev',
    descKey: 'services_dev_desc',
    onclick:"#dev"
  },
  {
    icon: <RiPencilAiFill size={25}/>,
    titleKey: 'services_graphic',
    descKey: 'services_graphic_desc',
    onclick:"#graphic"
  },
  {
    icon:<GoVideo size={25}/>,
    titleKey: 'services_video',
    descKey: 'services_video_desc',
    onclick:"#video"
  },
];

const Services = () => {
  const { t } = useTranslation();
  return (
    <section  className=''>
      <div className=' mx-auto'>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-4'>
          {services.map((s, i) => (
            <ServiceCard key={i} icon={s.icon} title={t(s.titleKey)} desc={t(s.descKey)} onClick={s.onclick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
