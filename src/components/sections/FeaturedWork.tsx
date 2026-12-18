
import { useTranslation } from '../../i18n'
import MySkills from '../ui/MySkills'
import ProjectCard from '../ui/ProjectCard'

import irooa from '../../assets/dev_works/irooa.png'
import scholarai from '../../assets/dev_works/scholarai.png'
import vacc from '../../assets/dev_works/vacc.png'

import { motion } from 'framer-motion'

const projects = [
  {
    titleKey: 'work_irooa',
    roleKey: 'work_product_design',
    gradFrom: 'from-purple-200',
    gradTo: 'to-blue-200',
    image: irooa,
  },
  {
    titleKey: 'work_scholar',
    roleKey: 'work_ui_design',
    gradFrom: 'from-indigo-200',
    gradTo: 'to-purple-200',
    image: scholarai,
  },
  {
    titleKey: 'work_vacc',
    roleKey: 'work_web_design',
    gradFrom: 'from-blue-200',
    gradTo: 'to-indigo-200',
    image: vacc,
  },
]

const FeaturedWork = () => {
  const { t } = useTranslation()

  return (
    <section
      id="work"
      className="px-4 py-24 bg-white/50"
    >
      <div className="max-w-7xl mx-auto">

        <MySkills />

        {/* SECTION HEADER */}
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
            {t('work_title')}
          </span>

          <h2 className="
            mt-3 text-3xl sm:text-4xl
            font-bold tracking-tight
            text-[#2E2833]
          ">
            {t('work_subtitle')}{' '}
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

        {/* PROJECTS GRID */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.titleKey}
              index={i}
              title={t(p.titleKey)}
              role={''}
              image={p.image}
              gradFrom={p.gradFrom}
              gradTo={p.gradTo}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturedWork
