import { lazy, Suspense } from 'react';

import '@fontsource-variable/plus-jakarta-sans';

// Éléments visibles dès l'arrivée : chargés immédiatement
import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import Separator from '../components/ui/separator';

// Animations
import { Reveal, ScrollProgressBar } from '../config/AnimatedComponents';
import { fadeIn, fadeUp } from '../config/animations';

// Sections sous la ligne de flottaison : chargées à la demande (code splitting)
const Perspectives = lazy(() => import('../components/sections/Perspectives'));
const Services = lazy(() => import('../components/sections/Services'));
const LatestWork = lazy(() => import('../components/sections/LatestWork'));
const MyTools = lazy(() => import('../components/layout/MyTools'));
const UIUX_projects = lazy(() => import('../components/sections/UIUX_projects'));
const GraphicDesign = lazy(() => import('../components/sections/GraphicDesign'));
const MyToolsGraphic = lazy(() => import('../components/layout/MyToolsGraphic'));
const FeaturedWork = lazy(() => import('../components/sections/FeaturedWork'));
const DevProject = lazy(() => import('../components/sections/Dev_project'));
const VideoDesign = lazy(() => import('../components/sections/VideoDesign'));
const MyToolsVideo = lazy(() => import('../components/layout/MyToolsVideo'));
const AboutMe = lazy(()=> import('../components/sections/AboutMe')); 
const Footer = lazy(() => import('../components/layout/Footer'));
// amount bas : les sections hautes se déclenchent dès qu'elles apparaissent
const AMOUNT = 0.1;

const Home_page = () => {
  return (
    <div className="relative min-h-screen bg-[#f8fafc] font-[Plus_Jakarta_Sans] text-[#2E2833] antialiased selection:bg-indigo-200 selection:text-indigo-900">
      {/* Barre de progression de lecture */}
      <ScrollProgressBar />

      <Navbar />

      <div className="flex flex-col gap-3 px-12">
        {/* Hero a déjà sa propre animation d'entrée */}
        <Hero />

        <Reveal variants={fadeIn} amount={AMOUNT}>
          <Separator name="i_capable" />
        </Reveal>

        <Suspense fallback={null}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <Perspectives />
          </Reveal>

          <Reveal variants={fadeUp} amount={AMOUNT}>
            <Services />
          </Reveal>

          <Reveal variants={fadeIn} amount={AMOUNT}>
            <Separator name="my_projects" />
          </Reveal>

          <Reveal variants={fadeUp} amount={AMOUNT}>
            <LatestWork />
          </Reveal>

          <Reveal variants={fadeIn} amount={AMOUNT}>
            <MyTools />
          </Reveal>

          <Reveal variants={fadeUp} amount={AMOUNT}>
            <UIUX_projects />
          </Reveal>

          <Reveal variants={fadeUp} amount={AMOUNT}>
            <GraphicDesign />
          </Reveal>

          <Reveal variants={fadeIn} amount={AMOUNT}>
            <MyToolsGraphic />
          </Reveal>

          <Reveal variants={fadeUp} amount={AMOUNT}>
            <FeaturedWork />
          </Reveal>

          <Reveal variants={fadeUp} amount={AMOUNT}>
            <DevProject />
          </Reveal>

          <Reveal variants={fadeUp} amount={AMOUNT}>
            <VideoDesign />
          </Reveal>

          <Reveal variants={fadeIn} amount={AMOUNT}>
            <MyToolsVideo />
          </Reveal>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <AboutMe />
          </Reveal>
          <Reveal variants={fadeIn} amount={AMOUNT}>
            <Footer />
          </Reveal>
        </Suspense>
      </div>
    </div>
  );
};

export default Home_page;