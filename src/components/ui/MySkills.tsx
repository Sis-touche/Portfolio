
import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '../../i18n'
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiGit
} from 'react-icons/si'

import type { IconType } from 'react-icons'
import { FaCss3Alt } from 'react-icons/fa';

interface Skill {
  name: string
  level: number
  icon: IconType
  color: string
}

function MySkills() {
  const { t } = useTranslation()

  const skills: Skill[][] = [
    [
      { name: 'HTML', level: 95, icon: SiHtml5, color: '#E44D26' },
      { name: 'CSS', level: 90, icon: FaCss3Alt , color: '#1572B6' },
      { name: 'JavaScript', level: 90, icon: SiJavascript, color: '#F7DF1E' }
    ],
    [
      { name: 'React.js', level: 85, icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', level: 80, icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'TypeScript', level: 85, icon: SiTypescript, color: '#3178C6' }
    ],
    [
      { name: 'Node.js', level: 80, icon: SiNodedotjs, color: '#68A063' },
      { name: 'Tailwind CSS', level: 90, icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Git', level: 85, icon: SiGit, color: '#F05032' }
    ]
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const
      }
    }
  }

  return (
    <section className="
      w-full bg-transparent
      px-5 sm:px-8 lg:px-12
      py-16 sm:py-20
      overflow-hidden
    ">

      <div className="max-w-[1500px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="
            text-[11px] sm:text-xs
            uppercase tracking-[3px]
            font-semibold text-purple-400/80
          ">
            {t('my_skills')}
          </span>

          <h2 className="
            mt-3 text-3xl sm:text-4xl
            font-bold tracking-tight
            text-[#2E2833]
          ">
            {t('technologies')}{' '}
            <span className="
              bg-gradient-to-r
              from-[#A855F7] to-[#6366F1]
              bg-clip-text text-transparent
            ">
              {t('i_master')}
            </span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 65 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="
              h-[3px] rounded-full
              bg-gradient-to-r
              from-purple-600 to-blue-500
              mx-auto mt-4
            "
          />
        </motion.div>

        {/* Skills grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="
            grid grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-x-8 lg:gap-x-10
            gap-y-8
          "
        >

          {skills.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className="flex flex-col gap-7"
            >

              {column.map((skill, index) => {
                const Icon = skill.icon

                return (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ y: -3 }}
                    className="group w-full"
                  >

                    {/* Skill header */}
                    <div className="
                      flex items-center justify-between
                      mb-3
                    ">

                      <div className="flex items-center gap-3">

                        <Icon
                          size={19}
                          color={skill.color}
                          className="
                            shrink-0
                            transition-transform duration-300
                            group-hover:scale-125
                          "
                        />

                        <span className="
                          text-sm sm:text-base
                          font-semibold
                          text-gray-[#2E2833]
                          transition-colors duration-300
                          group-hover:text-800
                        ">
                          {skill.name}
                        </span>

                      </div>

                      <motion.span
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: 0.4 + (columnIndex * 0.1) + (index * 0.1)
                        }}
                        className="
                          text-xs sm:text-sm
                          font-semibold
                          text-gray-400
                          tabular-nums
                        "
                      >
                        {skill.level}%
                      </motion.span>

                    </div>

                    {/* Progress bar */}
                    <div
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="
                        w-full h-[6px]
                        rounded-full
                        bg-[#29252E]
                        overflow-hidden
                      "
                    >

                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.3,
                          delay: 0.2 + (columnIndex * 0.15) + (index * 0.12),
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        className="
                          h-full rounded-full
                          bg-gradient-to-r
                          from-[#2563EB] to-[#9333EA]
                          relative
                        "
                      >

                        {/* Glow effect */}
                        <div className="
                          absolute right-0 top-0
                          h-full w-5
                          bg-white/20
                          blur-md
                        " />

                      </motion.div>

                    </div>

                  </motion.div>
                )
              })}

            </div>
          ))}

        </motion.div>

      </div>
    </section>
  )
}

export default MySkills
