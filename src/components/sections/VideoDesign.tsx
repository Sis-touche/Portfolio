import { useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

import Vodeo_project from './Video_project';
import Photo_Frame from '../ui/Photo_Frame';

import capcut from '../../assets/video_works/capcut.webp';
import higgs from '../../assets/video_works/higgsfield.webp';
import mask from '../../assets/video_works/masque.png';
import maskg from '../../assets/video_works/msg.webp';
import { ProjectImages } from '../../config/projectImages';

const videoFrames = [
  { photo: capcut, frame: maskg },
  { photo: higgs, frame: mask },
];

const EASE = [0.22, 1, 0.36, 1] as const;

// Fonction définie hors du composant : elle n'est pas recréée à chaque rendu
const slideIn = (direction: number, reduce: boolean | null) => ({
  initial: { opacity: 0, x: reduce ? 0 : direction * 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: EASE },
});

/**
 * Vidéo d'arrière-plan : ne se télécharge et ne joue que lorsque la section
 * est (presque) visible, et se met en pause dès qu'elle sort de l'écran.
 */
function BackgroundVideo({
  src,
  poster,
  disabled,
}: {
  src: string;
  poster?: string;
  disabled: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: '200px 0px' });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (inView && !disabled) {
      // play() peut être refusé par le navigateur (économiseur de données...) : on ignore l'erreur
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [inView, disabled]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      disableRemotePlayback
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

const VideoDesign = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="video" className="w-full scroll-mt-24 px-4 py-12">
      {/* BACKGROUND CONTAINER */}
      <div className="relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-3xl bg-[#100D17]">
        {/* BACKGROUND VIDEO */}
        <BackgroundVideo
          src={ProjectImages.video}
          poster={ProjectImages.videothumb}
          disabled={Boolean(reduceMotion)}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 -z-10 bg-[#100D17]/70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-950/30 via-transparent to-blue-950/30" />

        {/* CONTENT */}
        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-5 md:grid-cols-[1fr_1.1fr_1fr] lg:gap-8">
          {/* LEFT FRAME */}
          <motion.div
            {...slideIn(-1, reduceMotion)}
            className="flex w-full justify-center md:justify-start"
          >
            <Photo_Frame
              photo={videoFrames[0].photo}
              frame={videoFrames[0].frame}
              zoom={1}
              // Jamais plus large que sa colonne : plus de débordement sur mobile
              width="min(100%, 450px)"
              className="max-w-[240px] md:max-w-none"
            />
          </motion.div>

          {/* CENTER CONTENT */}
          <motion.div {...slideIn(0, reduceMotion)} className="relative z-10 w-full">
            <Vodeo_project />
          </motion.div>

          {/* RIGHT FRAME */}
          <motion.div
            {...slideIn(1, reduceMotion)}
            className="flex w-full justify-center md:justify-end"
          >
            <Photo_Frame
              photo={videoFrames[1].photo}
              frame={videoFrames[1].frame}
              zoom={1}
              width="min(100%, 370px)"
              className="max-w-[200px] md:max-w-none"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoDesign;