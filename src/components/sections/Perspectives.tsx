import '@fontsource-variable/ancizar-serif';

import { useTranslation } from '../../i18n';

function Perspectives() {
  const { t } = useTranslation();

  return (
    <section
      id="services"
      className="flex scroll-mt-20 flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between md:gap-8"
    >
      <h2 className="font-['Ancizar_Serif_Variable'] text-3xl font-bold leading-tight text-[#2E2833] sm:text-4xl lg:text-[34px]">
        {t('my_perspective')}{' '}
        <span className="block bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text pb-1 italic text-transparent">
          {t('my_perspecive_hightlight')}
        </span>
      </h2>

      <p className="max-w-[520px] md:shrink-0 md:basis-1/2">
        {t('perspective_description')}
      </p>
    </section>
  );
}

export default Perspectives;