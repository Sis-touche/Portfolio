import { motion, useReducedMotion } from 'framer-motion'

import Vodeo_project from './Video_project'

import Photo_Frame from '../ui/Photo_Frame'

import capcut from '../../assets/video_works/capcut.png'
import higgs from '../../assets/video_works/higgsfield.png'
import mask from '../../assets/video_works/masque.png'
import maskg from '../../assets/video_works/msg.png'
import { ProjectImages } from '../../config/projectImages'

const videoFrames = [
  { photo: capcut, frame: maskg },
  { photo: higgs, frame: mask },
]

const VideoDesign = () => {
  const reduceMotion = useReducedMotion()

  const animation = (direction: number) => ({
    initial: {
      opacity: 0,
      x: reduceMotion ? 0 : direction * 40,
    },
    whileInView: {
      opacity: 1,
      x: 0,
    },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  })

  return (
    <section id='video' className="w-full py-12 px-4">

      {/* BACKGROUND CONTAINER */}
      <div className="
        relative isolate
        w-full max-w-7xl
        mx-auto
        overflow-hidden
        rounded-3xl
        bg-[#100D17]
      ">

        {/* BACKGROUND VIDEO */}
        <video
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="metadata"
          className="
            absolute inset-0
            w-full h-full
            object-cover
            -z-20
          "
        >
          <source src={ProjectImages['video']} type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="
          absolute inset-0 -z-10
          bg-[#100D17]/70
        " />

        <div className="
          absolute inset-0 -z-10
          bg-gradient-to-br
          from-purple-950/30
          via-transparent
          to-blue-950/30
        " />

        {/* CONTENT */}
        <div className="
          relative z-10
          grid grid-cols-1
          md:grid-cols-[1fr_1.1fr_1fr]
          items-center
          gap-5 lg:gap-8
          w-full
        ">

          {/* LEFT FRAME */}
          <motion.div
            {...animation(-1)}
            className="
              flex justify-center
              md:justify-start
              w-full
            "
          >
            <Photo_Frame
              photo={videoFrames[0].photo}
              frame={videoFrames[0].frame}
              zoom={1}
              width='450px'
            />
          </motion.div>

          {/* CENTER CONTENT */}
          <motion.div
            {...animation(0)}
            className="
              relative z-10
              w-full
            "
          >
            <Vodeo_project />
          </motion.div>

          {/* RIGHT FRAME */}
          <motion.div
            {...animation(1)}
            className="
              flex justify-center
              md:justify-end
              w-full
            "
          >
            <Photo_Frame
              photo={videoFrames[1].photo}
              frame={videoFrames[1].frame}
              zoom={1}
              width='370px'
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default VideoDesign
