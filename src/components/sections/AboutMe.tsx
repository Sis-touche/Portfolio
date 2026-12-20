
import { BiCheck } from 'react-icons/bi';
import { BsArrowRight } from 'react-icons/bs';


import { useTranslation } from '../../i18n';

const AboutMe = () => {
  const { t } = useTranslation();

  const services = [
    'about_service_1',
    'about_service_2',
    'about_service_3',
  ];

  return (
    <section id='about' className="w-full bg-[#0b0912] rounded-[28px] px-8 md:px-12 py-10 md:py-7 overflow-hidden">

      <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8 md:gap-10">

        {/* Titre */}
        <div>
          <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            {t('about_heading')}
          </h2>
        </div>

        {/* Description */}
        <div>
          <p className="text-gray-400 text-sm md:text-[15px] leading-6 max-w-sm">
            {t('about_description')}
          </p>
        </div>

        {/* About me */}
        <div className="flex flex-col gap-5">

          <h3 className="text-purple-400 text-xs font-semibold tracking-[3px]">
            {t('about_label')}
          </h3>

          <ul className="flex flex-col gap-3">
            {services.map((service) => (
              <li
                key={service}
                className="flex items-center gap-3 text-gray-200 text-sm"
              >
                <span className="flex items-center justify-center shrink-0 w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#a855f7] to-[#6d28d9] shadow-[0_0_12px_rgba(147,51,234,0.4)]">
                  <BiCheck size={13} strokeWidth={3} className="text-white" />
                </span>

                {t(service)}
              </li>
            ))}
          </ul>

          {/* Bouton */}
          <div>
            <button
              onClick={() => {
                document.getElementById('about')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }}
              className="group flex items-center gap-3 px-5 py-3 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-purple-600 hover:border-purple-500 transition-all duration-300"
            >
              {t('about_button')}

              <BsArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutMe;
