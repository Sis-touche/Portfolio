// uiux
import tsena from "../assets/uiux/tsena.webp"
import pokedex from '../assets/uiux/pokedex.webp'
import bookReading from '../assets/uiux/book-reading.webp'
import marketplace from '../assets/uiux/marketplace.webp'
import portfolio from '../assets/uiux/portfolio.webp'
import administratif from "../assets/uiux/admistratif.webp"
import scholar_ai from "../assets/uiux/Scholar_ai.webp"
// graphisme
import glass_woman from '../assets/photo_frame/glass_woman.webp'
import hair from '../assets/photo_frame/hair.webp'
import sandratra from '../assets/photo_frame/sandratra.webp'
import p11b from '../assets/photo_frame/p11b.webp'
import eclairage from '../assets/photo_frame/eclairage.webp';
import newyears from '../assets/photo_frame/New_chapter2027.webp';
import noel from "../assets/photo_frame/la_magie_de_noel.webp";
import restaurant from "../assets/photo_frame/Restaurant.webp";

import affiche from '../assets/photo_frame/com/Affiche.webp'
import bache from '../assets/photo_frame/com/bache.webp'
import rollup1 from '../assets/photo_frame/com/roll_up1.webp'
import rollup2 from '../assets/photo_frame/com/roll_up2.webp'
import rollup3 from '../assets/photo_frame/com/rollup3.webp'
import flyers1 from '../assets/photo_frame/com/flyers (1).webp'
import flyers2 from '../assets/photo_frame/com/flyers (2).webp'
import ilo from '../assets/photo_frame/com/tee-shirt_irooa_final.webp'
import stickers from '../assets/photo_frame/com/Stickers.webp'
import cadre1 from '../assets/photo_frame/Cadre.svg'
import cadre2 from '../assets/photo_frame/Cadre.png'
import cadre3 from '../assets/photo_frame/Cadre3.png'
import cadre4 from '../assets/photo_frame/Cadre4.png'


// video
import video from '../assets/video_works/video/video.mp4'
import videothumb from '../assets/video_works/thumbnail/videothumb.webp'
import promo from '../assets/video_works/video/Media1-opt.mp4';
import promothumb from "../assets/video_works/thumbnail/mediathumb.webp";


// dev
import irooa from '../assets/dev_works/irooa.webp'
import scholarai from '../assets/dev_works/scholarai.png'
import vacc from '../assets/dev_works/vacc.png'
import me_folio from '../assets/dev_works/me_folio.webp'

// cv
import cv from '../assets/cv/CV_Design_Fanantenana.pdf'

export const ProjectImages = {
    // uiux
pokedex,bookReading,marketplace,portfolio,tsena,administratif,scholar_ai,stickers,
// grapgic
glass_woman,hair,sandratra,p11b,affiche,bache,rollup1,rollup2,flyers1,flyers2,ilo,rollup3,eclairage,newyears,
restaurant,noel,
cadre1,cadre2,cadre3,cadre4,
// dev
irooa,scholarai,vacc,me_folio,
// video
video,promo,
videothumb,promothumb,
// cv
cv
} as const ;

export type ProjectImageKey = keyof typeof ProjectImages;

export const getProjectImage = (key?: string): string | undefined =>
  key && key in ProjectImages
    ? ProjectImages[key as ProjectImageKey]
    : undefined;