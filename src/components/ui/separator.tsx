import '@fontsource-variable/ancizar-serif';

import { useTranslation } from '../../i18n';

type SeparatorProps = {
  name: string;
};

function Separator({ name }: SeparatorProps) {
  const { t } = useTranslation();

  return (
    <div className="flex w-full items-center justify-start gap-3 pt-10 sm:gap-4">
      <span
        aria-hidden="true"
        className="block h-1 w-8 shrink-0 rounded-full bg-[#8E30D6] sm:w-10"
      />
      <h2
        className="min-w-0 bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text pb-0.5 font-['Ancizar_Serif_Variable'] text-base leading-snug tracking-wider text-transparent sm:text-[18px]"
      >
        {t(name)}
      </h2>
    </div>
  );
}

export default Separator;