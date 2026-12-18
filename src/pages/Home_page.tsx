import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import FeaturedWork from '../components/sections/FeaturedWork';
import GraphicDesign from '../components/sections/GraphicDesign';

import '@fontsource-variable/plus-jakarta-sans';
import Separator from '../components/ui/separator';
import Perspectives from '../components/sections/Perspectives';
import UIUX_projects from '../components/sections/UIUX_projects';
import LatestWork from '../components/sections/LatestWork';
import MyTools from '../components/layout/MyTools';
import MyToolsGraphic from '../components/layout/MyToolsGraphic';
import VideoDesign from '../components/sections/VideoDesign';
import MyToolsVideo from '../components/layout/MyToolsVideo';
import DevProject from '../components/sections/Dev_project';

const Home_page = () => {
  return (
    <div className=' font-[Plus_Jakarta_Sans] min-h-screen relative bg-[#f8fafc] text-[#2E2833] antialiased selection:bg-indigo-200 selection:text-indigo-900'>
      <Navbar />
      <div className='pl-12 pr-12 flex flex-col gap-3'>
        <Hero />
        <Separator name='i_capable' />
        <Perspectives />
        <Services />
        <Separator name='my_projects' />
        <LatestWork />
        <MyTools />
        <UIUX_projects />
        <GraphicDesign />
        <MyToolsGraphic />
        <FeaturedWork />
        <DevProject />
        <VideoDesign />
        <MyToolsVideo />
        <Footer />
      </div>
    </div>
  );
};

export default Home_page;
