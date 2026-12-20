import { useState, useEffect } from 'react';
import { useTranslation, LanguageSwitcher } from '../../i18n';
import Af from '../../assets/SVG.svg';
import { FaArrowRight, FaBars, FaTimes } from 'react-icons/fa';
import ContactModal from './ContactModal';
import { Reveal } from '../../config/AnimatedComponents';
import { fadeUp } from '../../config/animations';

const links = [
  { href: '#home', key: 'nav_home' },
  { href: '#services', key: 'nav_services' },
  { href: '#uiux', key: 'nav_work' },
  { href: '#about', key: 'nav_about' },
  { href: '#process', key: 'nav_process' },
  { href: '#testimonials', key: 'nav_testimonials' },
];

function Navbar() {
  const { t } = useTranslation();
  const [activeLink, setActiveLink] = useState<string>('#home');
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  // Empêche le scroll de la page quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Ferme le menu si on repasse en affichage desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveLink(href);
    setIsOpen(false);
  };

  return (
    <header className="w-full sticky top-0 z-50 backdrop-blur-md bg-transparent rounded-b-xl">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-12 py-3">
        {/* logo et titre */}
        <div className="flex items-center min-w-0">
          <img
            src={Af}
            alt="Logo"
            width={42}
            height={42}
            className="w-9 h-9 sm:w-[42px] sm:h-[42px] shrink-0"
          />
          <div className="flex flex-col items-start min-w-0">
            <h1 className="text-[#2E2833] font-bold text-[15px] sm:text-[17px] lg:text-[19px] truncate">
              Fanantenana Avotraina
            </h1>
            <p className="text-[#8E30D6] font-normal text-[11px] sm:text-[12.5px] truncate">
              Freelance Designer & Developer
            </p>
          </div>
        </div>

        {/* centre : desktop uniquement */}
        <nav className="hidden lg:block">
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
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          {/* bouton CTA : masqué sur mobile (repris dans le menu) */}
          <button
          onClick={() => setIsContactOpen(true)}
            className="hidden sm:flex items-center gap-3 px-5 lg:px-6 py-2.5 lg:py-3 bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED]
              text-white rounded-full text-[14px] font-semibold transition shadow-sm hover:shadow-md"
          >
            <span>{t('nav_lets_work')}</span>
            <FaArrowRight />
          </button>

          {/* bouton hamburger : mobile/tablette */}
          <button
            className="lg:hidden p-2 text-[#2E2833] text-xl"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* menu mobile */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out
          ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <nav className="px-4 sm:px-6 pb-5 bg-white/80 backdrop-blur-md rounded-b-xl">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href} className="border-b border-gray-200/70 last:border-0">
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`block py-3 text-[16px] font-medium transition
                    ${activeLink === link.href ? 'text-[#8E30D6]' : 'text-[#38323D]'}`}
                >
                  {t(link.key)}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA dans le menu, visible seulement sur très petits écrans */}
          <button
            onClick={() => setIsContactOpen(true)}
            className="sm:hidden mt-4 w-full flex items-center justify-center gap-3 px-6 py-3
              bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED]
              text-white rounded-full text-[14px] font-semibold shadow-sm"
          >
            <span>{t('nav_lets_work')}</span>
            <FaArrowRight />
          </button>
        </nav>
      </div>
      <Reveal variants={fadeUp} amount={0.8}>
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />
      </Reveal>
    </header>
  );
}

export default Navbar;