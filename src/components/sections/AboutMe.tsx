import { BiCheck } from 'react-icons/bi';
import { BsArrowRight } from 'react-icons/bs';

import { useTranslation } from '../../i18n';
import CVViewer from '../layout/CVViewer';
// Constante hors du composant : créée une seule fois
const services = ['about_service_1', 'about_service_2', 'about_service_3'];

const AboutMe = () => {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="w-full scroll-mt-24 overflow-hidden rounded-[28px] bg-[#0b0912] px-6 py-10 sm:px-8 md:px-12 md:py-7"
    >
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
        {/* Titre */}
        <div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
            {t('about_heading')}
          </h2>
        </div>

        {/* Description */}
        <div>
          <p className="max-w-sm text-sm leading-6 text-gray-400 md:text-[15px]">
            {t('about_description')}
          </p>
        </div>

        {/* About me : sur tablette, occupe toute la largeur sous les deux premiers blocs */}
        <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
          <h3 className="text-xs font-semibold tracking-[3px] text-purple-400">
            {t('about_label')}
          </h3>

          <ul className="flex flex-col gap-3">
            {services.map((service) => (
              <li
                key={service}
                className="flex items-center gap-3 text-sm text-gray-200"
              >
                <span
                  aria-hidden="true"
                  className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#a855f7] to-[#6d28d9] shadow-[0_0_12px_rgba(147,51,234,0.4)]"
                >
                  <BiCheck size={13} className="text-white" />
                </span>

                {t(service)}
              </li>
            ))}
          </ul>

          {/* Bouton */}
          <div>
            {/* <button
              type="button"
              onClick={() => {
                document.getElementById('about')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }}
              className="group flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:border-purple-500 hover:bg-purple-600"
            >
              {t('about_button')}

              <BsArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </button> */}
            {/* Bouton About Me : ouvre le CV */}
            {/* Bouton About Me : ouvre le CV */}
            <CVViewer
              trigger={
                <>
                  {t('about_button')}

                  <BsArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  />
                </>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;