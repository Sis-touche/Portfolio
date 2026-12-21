import { useTranslation } from '../../i18n';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-[#e2e8f0] pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 sm:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-[#64748b] sm:flex-row sm:text-left">
        <span>{t('footer_copyright')}</span>

        <div className="flex gap-4">
          <a href="#" className="transition-colors hover:text-indigo-600">
            {t('footer_privacy')}
          </a>
          <a href="#" className="transition-colors hover:text-indigo-600">
            {t('footer_terms')}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;