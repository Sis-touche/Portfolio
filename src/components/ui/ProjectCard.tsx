
import { motion, useReducedMotion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa'

interface ProjectCardProps {
  title: string
  role: string
  image: string
  gradFrom?: string
  gradTo?: string
  link?: string
  index?: number
}

const ProjectCard = ({
  title,
  role ='',
  image,
  gradFrom = 'from-purple-500',
  gradTo = 'to-blue-500',
  link = '#',
  index = 0
}: ProjectCardProps) => {

  const reduceMotion = useReducedMotion()

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
      scale: reduceMotion ? 1 : 0.97
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        delay: reduceMotion ? 0 : index * 0.12,
        ease: [0.22, 1, 0.36, 1] as const
      }
    }
  }

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}

      whileHover={reduceMotion ? undefined : {
        y: -7,
        transition: {
          duration: 0.35,
          ease: 'easeOut'
        }
      }}

      className="
        group relative w-full
        overflow-hidden
        rounded-2xl
        border border-white/10
        bg-[#111014]
        shadow-[0_15px_40px_rgba(0,0,0,0.35)]
        transition-colors duration-500
        hover:border-white/25
      "
    >

      {/* BACKGROUND IMAGE BLURRED */}
      <div className="absolute inset-0 overflow-hidden">

        <motion.img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          initial={false}
          animate={reduceMotion ? {} : { scale: 1.12 }}
          whileHover={reduceMotion ? undefined : {
            scale: 1.22
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}

          className="
            absolute inset-0
            w-full h-full
            object-cover
            blur-[6px]
            opacity-60
          "
        />

        {/* DARK OVERLAY */}
        <div className="
          absolute inset-0
          bg-black/10
        " />

        {/* SUBTLE COLOR GLOW */}
        <div className={`
          absolute inset-0
          bg-gradient-to-br ${gradFrom} ${gradTo}
          opacity-[0.10]
        `}/>

      </div>


      {/* IMAGE PREVIEW */}
      <div className="
        relative z-10
        h-[210px] sm:h-[220px] lg:h-[215px]
        flex items-center justify-center
        px-5 pt-5
        overflow-hidden
      ">

        {/* IMAGE FRAME */}
        <div className="
          relative
          w-full h-full
          overflow-hidden
          rounded-t-xl
          border border-white/15
          bg-[#25232b]
          shadow-[0_10px_30px_rgba(0,0,0,0.4)]
        ">

          <motion.img
            src={image}
            alt={title}
            loading="lazy"
            initial={false}

            whileHover={reduceMotion ? undefined : {
              scale: 1.035
            }}

            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1]
            }}

            className="
              w-full h-full
              object-contain
              object-center
            "
          />

        </div>

        {/* IMAGE LIGHT EFFECT */}
        <div className="
          absolute top-0 right-5
          w-28 h-28
          bg-purple-500/10
          blur-3xl
          pointer-events-none
        "/>

      </div>


      {/* DARK CONTENT SECTION */}
      <div className="
        relative z-20
        min-h-[200px]
        p-5 sm:p-6
        bg-[#151219]/95
        backdrop-blur-xl
        border-t border-white/[0.07]
      ">

        {/* PROJECT TITLE */}
        <h3 className="
          text-lg sm:text-xl
          font-semibold
          tracking-tight
          text-white
          transition-colors duration-300
          group-hover:text-purple-200
        ">
          {title}
        </h3>

        {/* PROJECT DESCRIPTION */}
        <p className="
          mt-1.5
          text-sm
          leading-relaxed
          text-gray-400
          line-clamp-2
        ">
          {role}
        </p>

        {/* PROJECT LINK */}
        <a
          href={link}
          target='_blank'
          aria-label={`View ${title} project`}
          className="
            group/link
            mt-4
            inline-flex
            items-center gap-2
            text-sm
            font-medium
            text-purple-300
            transition-colors duration-300
            hover:text-white
          "
        >
          View Project

          <FaArrowRight
            className="
              text-xs
              transition-transform duration-300
              group-hover/link:translate-x-1
            "
          />
        </a>

      </div>

    </motion.article>
  )
}

export default ProjectCard
