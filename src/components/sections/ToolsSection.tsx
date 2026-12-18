
import React from 'react'
import { useTranslation } from '../../i18n'

export interface Tool {
  name: string
  logo: string
  alt?: string
}

interface ToolsSectionProps {
  tools: Tool[]
  title?: string
  className?: string
}

function ToolsSection({
  tools,
  title,
  className = ''
}: ToolsSectionProps) {

  const { t } = useTranslation()

  return (
    <section className={`
      w-full bg-transparent py-6 px-5 sm:px-8
      ${className}
    `}>

      <div className="
        max-w-[1450px] mx-auto
        flex flex-wrap items-center
        justify-between gap-8 lg:gap-10
      ">

        {/* Section title */}
        <div className="
          flex items-center gap-5 shrink-0
          border-l-2 border-[#1685E8]
          pl-5
        ">
          <h2 className="
            font-['Ancizar_Serif_Variable']
            text-xl sm:text-2xl
            font-bold text-[#5B399C]
            whitespace-nowrap
          ">
            {title || t('my_tools')}
          </h2>
        </div>

        {/* Tools list */}
        <div className="
          flex flex-1 flex-wrap
          items-start justify-around
          gap-x-8 gap-y-6
        ">

          {tools.map((tool, index) => (
            <div
              key={`${tool.name}-${index}`}
              className="
                group flex items-center gap-3
                shrink-0
                transition-all duration-300
                hover:-translate-y-1
              "
            >

              {/* Tool logo */}
              <div className="
                w-12 h-12 sm:w-14 sm:h-14
                flex items-center justify-center
                shrink-0
              ">
                <img
                  src={tool.logo}
                  alt={tool.alt || tool.name}
                  loading="lazy"
                  className="
                    w-full h-full object-contain
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Tool name */}
              <span className="
                text-sm sm:text-base
                font-semibold text-[#55545C]
                whitespace-nowrap
                transition-colors duration-300
                group-hover:text-[#8E30D6]
              ">
                {tool.name}
              </span>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default ToolsSection
