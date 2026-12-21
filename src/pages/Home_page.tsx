import { lazy, Suspense, type ReactNode } from 'react';
import type { Variants } from 'framer-motion';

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
// 1. avec les autres imports lazy
const ParticleBackground = lazy(() => import('../components/ui/ParticleBackground'));

// Part de la section visible avant de déclencher son apparition
const AMOUNT = 0.1;

type SectionProps = {
  children: ReactNode;
  /** Classes Tailwind de hauteur minimale, affichées pendant le chargement de la section */
  placeholder: string;
  variants?: Variants;
  /** false si la section possède déjà ses propres animations d'apparition */
  reveal?: boolean;
};

/**
 * Regroupe Suspense (chargement) et Reveal (apparition au scroll).
 * Le placeholder réserve de la place pour limiter les sauts de mise en page.
 */
const Section = ({
  children,
  placeholder,
  variants = fadeUp,
  reveal = true,
}: SectionProps) => (
  <Suspense fallback={<div aria-hidden="true" className={placeholder} />}>
    {reveal ? (
      <Reveal variants={variants} amount={AMOUNT}>
        {children}
      </Reveal>
    ) : (
      children
    )}
  </Suspense>
);

const Home_page = () => {
  return (
    // overflow-x-clip : empêche tout défilement horizontal de la page (cadres, ombres,
    // éléments décalés), sans casser le header collant (contrairement à overflow-hidden)
    <div className="relative z-10 min-h-screen overflow-x-clip bg-[#f8fafc] font-['Plus_Jakarta_Sans_Variable',system-ui,sans-serif] text-[#2E2833] antialiased selection:bg-indigo-200 selection:text-indigo-900">
      {/* animation particule arriere plan */}
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>
      {/* Barre de progression */}
      <ScrollProgressBar />

      {/* Navigation */}
      <Navbar />

      {/* Marges latérales adaptées : 16 px sur mobile, 32 px sur tablette, 48 px sur desktop */}
      <div className="flex flex-col gap-3 px-4 sm:px-8 lg:px-12">
        {/* Hero */}
        <Hero />

        {/* Séparateur */}
        <Reveal variants={fadeIn} amount={AMOUNT}>
          <Separator name="i_capable" />
        </Reveal>

        {/* Perspectives */}
        <Section placeholder="min-h-[260px] md:min-h-[130px]">
          <Perspectives />
        </Section>

        {/* Services */}
        <Section placeholder="min-h-[700px] sm:min-h-[360px] lg:min-h-[200px]">
          <Services />
        </Section>

        {/* Séparateur projets */}
        <Reveal variants={fadeIn} amount={AMOUNT}>
          <Separator name="my_projects" />
        </Reveal>

        {/* Latest Work (UI / UX) */}
        <Section placeholder="min-h-[1400px] sm:min-h-[700px] lg:min-h-[380px]">
          <LatestWork />
        </Section>

        {/* Outils */}
        <Section variants={fadeIn} placeholder="min-h-[140px] lg:min-h-[100px]">
          <MyTools />
        </Section>

        {/* UI / UX */}
        <Section placeholder="min-h-[620px] md:min-h-[480px]">
          <UIUX_projects />
        </Section>

        {/* Graphic Design */}
        <Section placeholder="min-h-[900px] lg:min-h-[480px]">
          <GraphicDesign />
        </Section>

        {/* Outils Graphic Design */}
        <Section variants={fadeIn} placeholder="min-h-[160px] lg:min-h-[100px]">
          <MyToolsGraphic />
        </Section>

        {/* Featured Work : en-tête, compétences et cartes s'animent déjà seuls */}
        <Section reveal={false} placeholder="min-h-[1800px] md:min-h-[1400px] lg:min-h-[1000px]">
          <FeaturedWork />
        </Section>

        {/* Développement */}
        <Section placeholder="min-h-[600px] md:min-h-[460px]">
          <DevProject />
        </Section>

        {/* Vidéo : les 3 colonnes s'animent déjà seules */}
        <Section reveal={false} placeholder="min-h-[900px] md:min-h-[520px]">
          <VideoDesign />
        </Section>

        {/* Outils vidéo */}
        <Section variants={fadeIn} placeholder="min-h-[100px]">
          <MyToolsVideo />
        </Section>

        {/* À propos */}
        <Section placeholder="min-h-[520px] md:min-h-[300px]">
          <AboutMe />
        </Section>

        {/* Footer */}
        <Section variants={fadeIn} placeholder="min-h-[100px]">
          <Footer />
        </Section>
      </div>
    </div>
  );
};

export default Home_page;