import { memo } from 'react';
import { FaArrowRight, FaPlay } from 'react-icons/fa';

import lecture from '../../assets/lecture.svg';

interface BoutonViewAllProps {
  view_all: string;
  showreel: string;
  onViewAll?: () => void;
  onShowreel?: () => void;
}

function BoutonViewAll({
  view_all,
  showreel,
  onViewAll,
  onShowreel,
}: BoutonViewAllProps) {
  return (
    <div className="flex flex-col items-start gap-4">
      {/* Bouton View All */}
      <button
        type="button"
        onClick={onViewAll}
        className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/30 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <span>{view_all}</span>

        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
      </button>

      {/* Bouton Showreel */}
      <button
        type="button"
        onClick={onShowreel}
        className="group flex items-center gap-3 rounded-full transition-transform duration-300 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-purple-500 motion-reduce:transition-none motion-reduce:hover:translate-x-0"
      >
        <span className="relative flex items-center justify-center">
          <img
            src={lecture}
            alt=""
            aria-hidden="true"
            decoding="async"
            draggable={false}
            className="w-12 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />

          <FaPlay aria-hidden="true" className="absolute text-xs text-purple-600" />
        </span>

        <span className="text-base font-medium text-gray-700 transition-colors duration-300 group-hover:text-purple-600">
          {showreel}
        </span>
      </button>
    </div>
  );
}

export default memo(BoutonViewAll);