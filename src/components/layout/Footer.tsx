import { useTranslation } from '../../i18n';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className='border-t border-[#e2e8f0] py-10'>
      <div className='max-w-7xl mx-auto px-4 flex items-center justify-between text-xs text-[#64748b]'>
        <span>{t('footer_copyright')}</span>
        <div className='flex gap-4'>
          <a href='#' className='hover:text-indigo-600 transition'>
            {t('footer_privacy')}
          </a>
          <a href='#' className='hover:text-indigo-600 transition'>
            {t('footer_terms')}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
