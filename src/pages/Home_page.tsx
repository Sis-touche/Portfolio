
import { lazy, Suspense } from 'react';

import '@fontsource-variable/plus-jakarta-sans';

// Éléments visibles dès l'arrivée : chargés immédiatement
import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import Separator from '../components/ui/separator';

// Animations
import { Reveal, ScrollProgressBar } from '../config/AnimatedComponents';
import { fadeIn, fadeUp } from '../config/animations';

// Sections chargées à la demande (Code Splitting)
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
const AboutMe = lazy(() => import('../components/sections/AboutMe'));
const Footer = lazy(() => import('../components/layout/Footer'));

// Configuration des animations
const AMOUNT = 0.1;

// Fallback léger pour éviter les changements brusques de mise en page
const SectionFallback = ({ height = 100 }: { height?: number }) => (
  <div
    aria-hidden="true"
    style={{ minHeight: `${height}px` }}
  />
);

const Home_page = () => {
  return (
    <div className="relative min-h-screen bg-[#f8fafc] font-[Plus_Jakarta_Sans] text-[#2E2833] antialiased selection:bg-indigo-200 selection:text-indigo-900">

      {/* Barre de progression */}
      <ScrollProgressBar />

      {/* Navigation */}
      <Navbar />

      <div className="flex flex-col gap-3 px-12">

        {/* Hero */}
        <Hero />

        {/* Séparateur */}
        <Reveal variants={fadeIn} amount={AMOUNT}>
          <Separator name="i_capable" />
        </Reveal>

        {/* Perspectives */}
        <Suspense fallback={<SectionFallback height={150} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <Perspectives />
          </Reveal>
        </Suspense>

        {/* Services */}
        <Suspense fallback={<SectionFallback height={150} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <Services />
          </Reveal>
        </Suspense>

        {/* Séparateur projets */}
        <Reveal variants={fadeIn} amount={AMOUNT}>
          <Separator name="my_projects" />
        </Reveal>

        {/* Latest Work */}
        <Suspense fallback={<SectionFallback height={200} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <LatestWork />
          </Reveal>
        </Suspense>

        {/* Outils */}
        <Suspense fallback={<SectionFallback height={100} />}>
          <Reveal variants={fadeIn} amount={AMOUNT}>
            <MyTools />
          </Reveal>
        </Suspense>

        {/* UI / UX */}
        <Suspense fallback={<SectionFallback height={200} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <UIUX_projects />
          </Reveal>
        </Suspense>

        {/* Graphic Design */}
        <Suspense fallback={<SectionFallback height={200} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <GraphicDesign />
          </Reveal>
        </Suspense>

        {/* Outils Graphic Design */}
        <Suspense fallback={<SectionFallback height={100} />}>
          <Reveal variants={fadeIn} amount={AMOUNT}>
            <MyToolsGraphic />
          </Reveal>
        </Suspense>

        {/* Featured Work */}
        <Suspense fallback={<SectionFallback height={200} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <FeaturedWork />
          </Reveal>
        </Suspense>

        {/* Développement */}
        <Suspense fallback={<SectionFallback height={200} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <DevProject />
          </Reveal>
        </Suspense>

        {/* Vidéo */}
        <Suspense fallback={<SectionFallback height={200} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <VideoDesign />
          </Reveal>
        </Suspense>

        {/* Outils vidéo */}
        <Suspense fallback={<SectionFallback height={100} />}>
          <Reveal variants={fadeIn} amount={AMOUNT}>
            <MyToolsVideo />
          </Reveal>
        </Suspense>

        {/* À propos */}
        <Suspense fallback={<SectionFallback height={200} />}>
          <Reveal variants={fadeUp} amount={AMOUNT}>
            <AboutMe />
          </Reveal>
        </Suspense>

        {/* Footer */}
        <Suspense fallback={<SectionFallback height={100} />}>
          <Reveal variants={fadeIn} amount={AMOUNT}>
            <Footer />
          </Reveal>
        </Suspense>

      </div>
    </div>
  );
};

export default Home_page;
