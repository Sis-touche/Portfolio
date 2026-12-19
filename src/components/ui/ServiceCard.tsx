import type { ReactNode } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import Icons_gradient from './Icons_gradient';
import { Magnetic } from '../../config/AnimatedComponents';

type ServiceCardProps = {
  icon: ReactNode;
  title: string;
  desc: string;
  // onClick?: () => void;

  onClick:string;
};

const ServiceCard = ({ icon, title, desc, onClick }: ServiceCardProps) => {
  return (
    <a href={onClick} className="group flex flex-col bg-white rounded-2xl border border-[#7C3AED]/10 p-5 shadow-sm shadow-[#7C3AED]/10 hover:shadow-xl transition">
      <Magnetic>
      <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mb-6 group-hover:bg-indigo-600/60 transition">
        <Icons_gradient icon={icon} />
      </div>
      </Magnetic>
      <div className="flex flex-col items-start gap-2">
        <h3 className="font-['Ancizar_Serif_Variable'] text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text text-transparent">
          {title}
        </h3>
      </div>

      <div className='flex justify-between items-center gap-5'>
        <p className=" text-[#38323D]">{desc}</p>
          <div className="flex justify-center">
            {/* <button
              type="button"
              onClick={onClick}
              aria-label={title}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg shadow-[#111827]/15 hover:shadow-xl transition"
            > */}
            <a 
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg shadow-[#111827]/15 hover:shadow-xl transition"
            href= {onClick}>
              <FaArrowRight className="text-slate-800" />
            </a>
            {/* </button> */}
          </div>
      </div>
    </a>
  );
};

export default ServiceCard;