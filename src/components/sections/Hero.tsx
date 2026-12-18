// import { TbPointFilled } from 'react-icons/tb';
// import { FaArrowRight } from 'react-icons/fa';
// import '@fontsource-variable/ancizar-serif';
// import { useTranslation } from '../../i18n';
// import icons_lecture from '../../assets/Icon.png';
// import me from '../../assets/me.png';
// import calendar from "../../assets/calendar.png";
// import layers from "../../assets/layers.png";
// import events from "../../assets/emoji_events.png";
// function Hero() {
//   const { t } = useTranslation();

//   const stats = [
//   { icon: calendar, value: '2', labelKey: 'stat_years' },
//   { icon: layers, value: '10+', labelKey: 'stat_projects' },
//   { icon: events, value: '98%', labelKey: 'stat_clients' },
// ];
//   return (
//     <section
//       id="home"
//       className="grid grid-cols-1 lg:grid-cols-2 items-center gap-5 w-full"
//     >
//       {/* gauche */}
//       <div className="flex flex-col gap-5 items-start justify-start w-155">
//         {/* badge */}
//         <div className="flex items-center justify-center gap-2 bg-[#2E2833]/50 py-1 px-[14px] rounded-full w-fit">
//           <TbPointFilled className="w-8 h-8 text-blue-600" />
//           <span className="font-medium text-[#E7E0ED]">
//             {t('hero_available')}
//           </span>
//         </div>

//         {/* titre */}
//         <div className="flex flex-col gap-4">
//           <h1 className="font-['Ancizar_Serif_Variable'] text-4xl sm:text-5xl lg:text-[64px] font-bold text-[#2E2833] leading-none max-w-[620px]">
//             {t('hero_title_1')}{' '}
//             <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] font-bold italic bg-clip-text text-transparent">
//               {t('hero_title_highlight')}
//             </span>
//           </h1>
//           <p className="max-w-[520px]">{t('hero_description')}</p>
//         </div>

//         {/* boutons */}
//         <div className="flex items-start justify-start gap-4">
//           <button
//             type="button"
//             className="px-6 py-3 bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED]
//               text-white rounded-full text-[14px] font-semibold transition shadow-sm hover:shadow-md
//               flex items-center gap-3"
//           >
//             <span>{t('hero_hire_me')}</span>
//             <FaArrowRight />
//           </button>
//           <button
//             type="button"
//             className="flex items-center gap-3 px-6 py-3 border border-[#2E2833] rounded-full text-[14px]
//               bg-[#2E2833] font-semibold text-white hover:text-[#2E2833] hover:bg-[#f1f5f9] transition"
//           >
//             <img src={icons_lecture} alt="" />
//             <span>{t('hero_watch_intro')}</span>
//           </button>
//         </div>
//            {/* statistiques */}
//          <div className="w-100 pt-10 border-t border-gray-500">
//            <div className="grid grid-cols-3 divide-x divide-gray-500">
//              {stats.map(({ icon, value, labelKey }) => (
//                <div key={labelKey} className="flex items-center justify-center gap-2 px-2">
//                  <img src={icon} alt="" className="w-5 h-5" />
//                  <div className="leading-6">
//                    <p className="font-bold text-[24px]">{value}</p>
//                    <p className="font-medium text-[13px]">{t(labelKey)}</p>
//                  </div>
//                </div>
//              ))}
//            </div>
//          </div>
//         </div>

//       {/* droite */}
//        {/* <div className="w-full max-w-[700px] aspect-[700/547] rounded-3xl overflow-hidden lg:justify-self-end"> */}
//       <div className="min-w-[700px] h-[547px] rounded-3xl overflow-hidden relative shrink-0 lg:justify-self-end">
//         <img src={me} alt="Profile" className="w-full h-full object-cover" />
//       </div>
//     </section>
//   ); 
// }

// export default Hero;

import { TbPointFilled } from 'react-icons/tb';
import { FaArrowRight, FaRegCalendarAlt } from 'react-icons/fa';
import '@fontsource-variable/ancizar-serif';
import { useTranslation } from '../../i18n';
import icons_lecture from '../../assets/Icon.png';
import me from '../../assets/me.png';
import { MdEmojiEvents, MdLayers } from 'react-icons/md';
import Icons_gradient from '../ui/Icons_gradient';

const stats = [
  { icon: <FaRegCalendarAlt size={20} />, value: '2', labelKey: 'stat_years' },
  { icon: <MdLayers size={25}/>, value: '10+', labelKey: 'stat_projects' },
  { icon: <MdEmojiEvents size={25}/>, value: '98%', labelKey: 'stat_clients' },
];

function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-5 w-full"
    >
      {/* gauche */}
      <div className="flex flex-col gap-5 items-start w-full max-w-[620px] mt-10">
        {/* badge */}
        <div className="flex items-center gap-2 bg-[#2E2833]/50 py-1 px-[14px] rounded-full w-fit">
          <TbPointFilled className="w-8 h-8 text-blue-600" />
          <span className="font-medium text-[#E7E0ED]">{t('hero_available')}</span>
        </div>

        {/* titre */}
        <div className="flex flex-col gap-4">
          <h1 className="font-['Ancizar_Serif_Variable'] text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#2E2833] leading-none">
            {t('hero_title_1')}{' '}
            <br />
            <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] italic bg-clip-text text-transparent">
              {t('hero_title_highlight')}
            </span>
          </h1>
          <p className="max-w-[520px]">{t('hero_description')}</p>
        </div>

        {/* boutons */}
        <div className="flex flex-wrap items-start gap-4">
          <button
            type="button"
            className="px-6 py-3 bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED]
              text-white rounded-full text-[14px] font-semibold transition shadow-sm hover:shadow-md
              flex items-center gap-3"
          >
            <span>{t('hero_hire_me')}</span>
            <FaArrowRight />
          </button>
          <button
            type="button"
            className="flex items-center gap-3 px-6 py-3 border border-[#2E2833] rounded-full text-[14px]
              bg-[#2E2833] font-semibold text-white hover:text-[#2E2833] hover:bg-[#f1f5f9] transition"
          >
            <img src={icons_lecture} alt="" />
            <span>{t('hero_watch_intro')}</span>
          </button>
        </div>

        {/* statistiques */}
        <div className="w-150 pt-5 border-t border-gray-500">
          <div className="grid grid-cols-3 divide-x divide-gray-500">
            {stats.map(({ icon, value, labelKey }) => (
              <div key={labelKey} className="flex items-center justify-center gap-2 px-2">
                <Icons_gradient icon ={icon} />
                <div className="leading-6">
                  <p className="font-bold text-[24px]">{value}</p>
                  <p className="font-medium text-[13px]">{t(labelKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* droite */}
      <div className="w-full max-w-[700px] aspect-[700/547] rounded-3xl overflow-hidden lg:justify-self-end">
        <img src={me} alt="Profile" className="w-full h-full object-cover" />
      </div>
    </section>
  );
}

export default Hero;