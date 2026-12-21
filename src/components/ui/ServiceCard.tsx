import { memo, type ReactNode } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import '@fontsource-variable/ancizar-serif';

import Icons_gradient from './Icons_gradient';
import { Magnetic } from '../../config/AnimatedComponents';

type ServiceCardProps = {
  icon: ReactNode;
  title: string;
  desc: string;
  /** Ancre de la section visée, par exemple "#uiux" */
  href: string;
};

const ServiceCard = ({ icon, title, desc, href }: ServiceCardProps) => (
  <a
    href={href}
    className="group flex flex-col rounded-2xl border border-[#7C3AED]/10 bg-white p-5 shadow-sm shadow-[#7C3AED]/10 transition-shadow duration-300 hover:shadow-xl"
  >
    {/* self-start : l'effet magnétique ne s'étend plus sur toute la largeur de la carte */}
    <Magnetic className="self-start">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 transition-colors duration-300 group-hover:bg-indigo-600/60">
        <Icons_gradient icon={icon} />
      </div>
    </Magnetic>

    <div className="flex flex-col items-start gap-2">
      <h3 className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text pb-1 font-['Ancizar_Serif_Variable'] text-xl font-bold text-transparent sm:text-2xl">
        {title}
      </h3>
    </div>

    <div className="flex items-center justify-between gap-5">
      <p className="text-[#38323D]">{desc}</p>

      {/* <span> et non <a> : un lien ne peut pas contenir un autre lien */}
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-lg shadow-[#111827]/15 transition-shadow duration-300 group-hover:shadow-xl"
      >
        <FaArrowRight className="text-slate-800" />
      </span>
    </div>
  </a>
);

// memo : la carte ne se redessine que si ses propriétés changent
export default memo(ServiceCard);