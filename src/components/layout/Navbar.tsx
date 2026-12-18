import React, { useState } from 'react';
import { useTranslation, LanguageSwitcher } from '../../i18n';
import Af from '../../assets/SVG.svg';
import { FaArrowRight } from 'react-icons/fa';

const links = [
  { href: '#home', key: 'nav_home' },
  { href: '#about', key: 'nav_about' },
  { href: '#services', key: 'nav_services' },
  { href: '#work', key: 'nav_work' },
  { href: '#process', key: 'nav_process' },
  { href: '#testimonials', key: 'nav_testimonials' },
];

function Navbar() {
  const { t } = useTranslation();
  const [activeLink, setActiveLink] = useState<string>('#home');

  return (
    <div className="w-full pl-12 pr-12  flex items-center justify-between backdrop-blur-md bg-transparent py-3 sticky top-0 z-50 rounded-b-xl">
      {/* logo et titre */}
      <div className="flex items-center">
        <img src={Af} alt="Logo" width={42} height={42} />
        <div className="flex flex-col items-start">
          <h1 className="text-[#2E2833] font-bold text-[19px]">Fanantenana Avotraina</h1>
          <p className="text-[#8E30D6] font-normal text-[12.5px]">Freelance Designer & Developer</p>
        </div>
      </div>

      {/* centre */}
      <nav>
        <ul className="flex gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setActiveLink(link.href)}
                className={`text-[#38323D] font-medium text-[15px] transition
                  underline-offset-4 decoration-[#8E30D6] hover:underline
                  ${activeLink === link.href ? 'underline text-indigo-600' : ''}`}
              >
                {t(link.key)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* droite */}
      <div className="flex items-center gap-3">
        <LanguageSwitcher />
        <button
          className="flex items-center gap-3 px-6 py-3 bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED]
            text-white rounded-full text-[14px] font-semibold transition shadow-sm hover:shadow-md"
        >
          <span>{t('nav_lets_work')}</span>
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}

export default Navbar;