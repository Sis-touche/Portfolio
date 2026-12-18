
import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

import pokedex from '../../assets/uiux/pokedex.png'
import bookReading from '../../assets/uiux/book-reading.png'
import marketplace from '../../assets/uiux/marketplace.png'
import portfolio from '../../assets/uiux/portfolio.png'
import { useTranslation } from '../../i18n'

function LatestWork() {
  const { t } = useTranslation()

  const projects = [
    {
      id: 1,
      title: t('project_pokedex'),
      image: pokedex,
      link: '#'
    },
    {
      id: 2,
      title: t('project_book_reading'),
      image: bookReading,
      link: '#'
    },
    {
      id: 3,
      title: t('project_marketplace'),
      image: marketplace,
      link: '#'
    },
    {
      id: 4,
      title: t('project_portfolio'),
      image: portfolio,
      link: '#'
    }
  ]

  return (
    <section className="w-full bg-transparent py-10 px-5 md:px-5">

      {/* Projects */}
      <div className="
        grid grid-cols-1 sm:grid-cols-2
        lg:grid-cols-4 gap-5
        max-w-[1100px] mx-auto
      ">

        {projects.map((project) => (
          <a
            href={project.link}
            key={project.id}
            aria-label={`${project.title} - ${t('view_project')}`}
            className="
              group relative block aspect-square
              overflow-hidden rounded-2xl
              bg-[#171717]
              border border-white/5
              shadow-xl
              transition-all duration-500
              hover:-translate-y-2
              hover:border-white/20
            "
          >

            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="
                absolute inset-0 w-full h-full
                object-cover
                transition-transform duration-700
                group-hover:scale-110
              "
            />

            {/* Overlay */}
            <div className="
              absolute inset-0
              bg-gradient-to-t
              from-black/90 via-black/20 to-black/10
            " />

            {/* Blur */}
            <div className="
              absolute bottom-0 left-0 right-0 h-28
              backdrop-blur-[3px]
              bg-white/[0.04]
              border-t border-white/[0.05]
              [mask-image:linear-gradient(to_bottom,transparent,black_45%)]
            " />

            {/* Content */}
            <div className="
              absolute bottom-0 left-0 right-0
              flex items-center justify-between
              p-5 md:p-6
            ">

              <h3 className="
                text-white text-xl md:text-xl
                font-medium tracking-tight
                transition-transform duration-300
                group-hover:translate-x-1
              ">
                {project.title}
              </h3>

              <span className="
                flex items-center justify-center
                w-10 h-10 md:w-11 md:h-11
                rounded-full bg-white text-black
                shrink-0
                transition-all duration-300
                group-hover:bg-purple-500
                group-hover:text-white
                group-hover:rotate-[-45deg]
              ">
                <FaArrowRight className="text-sm" />
              </span>

            </div>
          </a>
        ))}

      </div>
    </section>
  )
}

export default LatestWork
