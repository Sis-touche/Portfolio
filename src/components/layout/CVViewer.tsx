import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import CV_urlf from "../../assets/cv/CV_Design_Fanantenana.pdf";
import {
  FiArrowLeft,
  FiDownload,
  FiExternalLink,
  FiEye,
  FiFileText,
  FiX,
} from 'react-icons/fi';

import { useTranslation } from '../../i18n';
import { useHistoryBack } from '../../config/useHistoryBack';
import type { ReactNode } from 'react';

type CVViewerProps = {
  trigger?: ReactNode;
};
// Le PDF est importé depuis src/assets et Vite génère son URL de production.

const CV_URL = CV_urlf;
const CV_FILENAME = 'CV_Fanantenana.pdf';

/**
 * Le navigateur sait-il afficher un PDF dans la page ?
 * navigator.pdfViewerEnabled vaut false sur Chrome Android, par exemple.
 * Pour les navigateurs plus anciens qui n'ont pas cette propriété, on se rabat sur le type d'appareil.
 */
const supportsInlinePdf = (): boolean => {
  const flag = (navigator as Navigator & { pdfViewerEnabled?: boolean }).pdfViewerEnabled;
  if (typeof flag === 'boolean') return flag;
  return !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
};

export default function CVViewer({ trigger }: CVViewerProps) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const titleId = useId();
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [canEmbed] = useState(supportsInlinePdf);

  // Bouton retour du téléphone : ferme le viewer au lieu de quitter le site
  const handleBack = useCallback(() => setIsOpen(false), []);
  const close = useHistoryBack(isOpen, handleBack);

  // Page figée derrière + Échap + focus dans la fenêtre
  useEffect(() => {
    if (!isOpen) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    backBtnRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  return (
    <>
      {/* Bouton d'ouverture */}
      {/* <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-purple-500/20 transition-[transform,box-shadow] duration-300 hover:scale-105 hover:shadow-purple-500/40 motion-reduce:transition-none motion-reduce:hover:scale-100"
      >
        <FiFileText size={18} aria-hidden="true" />
        {t('cv_view')}
        <FiEye
          size={15}
          aria-hidden="true"
          className="transition-transform group-hover:scale-110 motion-reduce:transition-none"
        />
      </button> */}
     <button
        ref={openBtnRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="group flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:border-purple-500 hover:bg-purple-600"
        >
        {trigger ?? (
            <>
            <FiFileText size={18} aria-hidden="true" />
            {t('cv_view')}
            <FiEye size={15} aria-hidden="true" />
            </>
        )}
        </button>

      {/* Lecteur : rendu dans le body pour toujours couvrir tout l'écran */}
      {isOpen &&
        createPortal(
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] flex flex-col bg-[#09090f]"
          >
            {/* Barre supérieure */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#11111b] px-4 py-3 md:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  ref={backBtnRef}
                  type="button"
                  onClick={close}
                  aria-label={t('cv_back')}
                  className="rounded-full p-2 text-white transition-colors hover:bg-white/10"
                >
                  <FiArrowLeft size={22} />
                </button>

                <div className="min-w-0">
                  <h2 id={titleId} className="truncate text-sm font-semibold text-white md:text-base">
                    {t('cv_title')}
                  </h2>
                  <p className="truncate text-xs text-gray-400">{t('cv_subtitle')}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={CV_URL}
                  download={CV_FILENAME}
                  className="flex items-center gap-2 rounded-full bg-purple-600 px-3 py-2 text-xs text-white transition-colors hover:bg-purple-500 md:px-4 md:text-sm"
                >
                  <FiDownload size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">{t('cv_download')}</span>
                  <span className="sr-only sm:hidden">{t('cv_download')}</span>
                </a>

                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('cv_open')}
                  className="rounded-full p-2 text-gray-300 transition-colors hover:bg-white/10"
                >
                  <FiExternalLink size={19} />
                </a>

                {/* Sur mobile, la flèche de gauche suffit */}
                <button
                  type="button"
                  onClick={close}
                  aria-label={t('cv_close')}
                  className="hidden rounded-full p-2 text-gray-300 transition-colors hover:bg-red-500/20 hover:text-white md:block"
                >
                  <FiX size={22} />
                </button>
              </div>
            </header>

            {/* Zone PDF */}
            <main className="flex min-h-0 flex-1 justify-center bg-[#181820]">
              {canEmbed ? (
                <iframe
                  src={`${CV_URL}#toolbar=1&navpanes=0&view=FitH`}
                  title={t('cv_title')}
                  className="h-full w-full max-w-5xl border-0 bg-white"
                />
              ) : (
                // Navigateurs qui ne savent pas afficher un PDF dans la page (la plupart des mobiles)
                <div className="flex w-full max-w-md flex-col items-center justify-center gap-5 px-6 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-600/20 text-purple-300">
                    <FiFileText size={30} aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-6 text-gray-300">{t('cv_fallback')}</p>
                  <div className="flex w-full flex-col gap-3 sm:flex-row">
                    <a
                      href={CV_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-purple-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-500"
                    >
                      <FiExternalLink size={16} aria-hidden="true" />
                      {t('cv_open')}
                    </a>
                    <a
                      href={CV_URL}
                      download={CV_FILENAME}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                    >
                      <FiDownload size={16} aria-hidden="true" />
                      {t('cv_download')}
                    </a>
                  </div>
                </div>
              )}
            </main>
          </motion.div>,
          document.body,
        )}
    </>
  );
}