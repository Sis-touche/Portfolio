import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { FaArrowRight, FaBars, FaTimes } from 'react-icons/fa';

import { useTranslation, LanguageSwitcher } from '../../i18n';
import Af from '../../assets/SVG.svg';

// La modale (et EmailJS) n'est chargée qu'au besoin : bundle initial plus léger.
// Hero utilise le même import dynamique, donc le fichier n'est téléchargé qu'une fois.
const ContactModal = lazy(() => import('./ContactModal'));
const preloadContactModal = () => {
  void import('./ContactModal');
};

const links = [
  { href: '#home', key: 'nav_home' },
  { href: '#services', key: 'nav_services' },
  { href: '#uiux', key: 'nav_work' },
  { href: '#about', key: 'nav_about' },
  // { href: '#process', key: 'nav_process' },
  // { href: '#testimonials', key: 'nav_testimonials' },
];

function Navbar() {
  const { t } = useTranslation();
  const [activeLink, setActiveLink] = useState<string>('#home');
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Menu mobile ouvert : bloque le scroll de la page + Échap pour fermer
  useEffect(() => {
    if (!isOpen) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  // Ferme le menu si on passe en affichage desktop.
  // matchMedia ne se déclenche qu'au franchissement du seuil,
  // alors que "resize" se déclenche en continu pendant le redimensionnement.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleLinkClick = useCallback((href: string) => {
    setActiveLink(href);
    setIsOpen(false);
  }, []);

  const openContact = useCallback(() => {
    setIsOpen(false); // referme le menu mobile derrière la modale
    setIsContactOpen(true);
  }, []);

  const closeContact = useCallback(() => setIsContactOpen(false), []);

  return (
    <header className="sticky top-0 z-50 w-full rounded-b-xl bg-[#f8fafc]/95 lg:bg-[#f8fafc]/60 lg:backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-12">
        {/* logo et titre */}
        <div className="flex min-w-0 items-center">
          <img
            src={Af}
            alt="Logo"
            width={42}
            height={42}
            decoding="async"
            className="h-9 w-9 shrink-0 sm:h-[42px] sm:w-[42px]"
          />
          <div className="flex min-w-0 flex-col items-start">
            {/* <p> et non <h1> : le vrai h1 de la page est dans le Hero */}
            <p className="truncate text-[15px] font-bold text-[#2E2833] sm:text-[17px] lg:text-[19px]">
              Fanantenana Avotraina
            </p>
            <p className="truncate text-[11px] font-normal text-[#8E30D6] sm:text-[12.5px]">
              Graphic & Designer & Developer
            </p>
          </div>
        </div>

        {/* centre : desktop uniquement */}
        <nav className="hidden lg:block" aria-label="Navigation principale">
          <ul className="flex gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  className={`text-[15px] font-medium text-[#38323D] decoration-[#8E30D6] underline-offset-4 transition-colors hover:underline ${
                    activeLink === link.href ? 'text-indigo-600 underline' : ''
                  }`}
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
            type="button"
            onClick={openContact}
            onMouseEnter={preloadContactModal}
            onFocus={preloadContactModal}
            className="hidden items-center gap-3 rounded-full bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-shadow hover:shadow-md sm:flex lg:px-6 lg:py-3"
          >
            <span>{t('nav_lets_work')}</span>
            <FaArrowRight />
          </button>

          {/* bouton hamburger : mobile/tablette */}
          <button
            type="button"
            className="p-2 text-xl text-[#2E2833] lg:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* menu mobile : positionné sous le header et animé en opacity/transform
          (compositeur GPU) au lieu de max-height (recalcul de mise en page).
          "invisible" le retire aussi du clavier et des lecteurs d'écran quand il est fermé. */}
      <div
        id="mobile-menu"
        className={`absolute left-0 right-0 top-full transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          isOpen
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav
          aria-label="Navigation mobile"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain rounded-b-xl bg-white/95 px-4 pb-5 shadow-lg sm:px-6 md:bg-white/80 md:backdrop-blur-md"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href} className="border-b border-gray-200/70 last:border-0">
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`block py-3 text-[16px] font-medium transition-colors ${
                    activeLink === link.href ? 'text-[#8E30D6]' : 'text-[#38323D]'
                  }`}
                >
                  {t(link.key)}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA dans le menu, visible seulement sur très petits écrans */}
          <button
            type="button"
            onClick={openContact}
            onTouchStart={preloadContactModal}
            className="mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED] px-6 py-3 text-[14px] font-semibold text-white shadow-sm sm:hidden"
          >
            <span>{t('nav_lets_work')}</span>
            <FaArrowRight />
          </button>
        </nav>
      </div>

      {/* Modale : montée seulement quand elle est ouverte */}
      {isContactOpen && (
        <Suspense fallback={null}>
          <ContactModal isOpen={isContactOpen} onClose={closeContact} />
        </Suspense>
      )}
    </header>
  );
}

export default Navbar;