import { useTranslation } from '../../i18n';

type SeparatorProps = {
  name: string;
};

function Separator({ name }: SeparatorProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-start gap-3 sm:gap-4 w-full pt-10">
      <span aria-hidden="true" className="block w-8 sm:w-10 h-1 shrink-0 bg-[#8E30D6] rounded-full" />
      <h2
        className="w-fit bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text text-transparent
          font-['Ancizar_Serif_Variable'] text-base sm:text-[18px] tracking-wider"
      >
        {t(name)}
      </h2>
    </div>
  );
}

export default Separator;