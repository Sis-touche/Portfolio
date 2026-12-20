import GraphicProject from './Graphic_project';
import PhotoFrame from '../ui/Photo_Frame';
import data from '../../data/project.json';
import { ProjectImages } from '../../config/projectImages';

type ImageKey = keyof typeof ProjectImages;

type GraphicItem = {
  id: string;
  alt: string;
  photo: ImageKey;
  frame: ImageKey;
  positionClass: string;
  shadow: string;
  zoom: number;
  position: string;
};

// Données et constantes hors du composant : calculées une seule fois
const graphic = (data.graphic as unknown as GraphicItem[]).slice(0, 4);

const FRAME_WIDTH = 'clamp(145px, 23vw, 290px)';

// - transition-transform au lieu de transition-all : seul le mouvement est animé
//   (pas l'ombre, ni les couleurs, ni le reste)
// - transform-gpu : chaque cadre est promu sur sa propre couche GPU, donc le
//   survol ne redessine pas l'image
// - motion-reduce : pas d'animation pour les personnes qui l'ont désactivée
const ITEM_BASE_CLASS =
  'absolute top-1/2 -translate-y-1/2 transform-gpu transition-transform duration-500 ease-out ' +
  'hover:z-50 hover:scale-110 hover:-translate-y-[55%] ' +
  'motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:-translate-y-1/2';

function GraphicDesign() {
  return (
    <section
      id="graphic"
      className="grid w-full scroll-mt-40 grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-5"
    >
      <GraphicProject />

      <div className="relative flex min-h-[320px] w-full items-center overflow-visible sm:min-h-[400px] lg:min-h-[450px]">
        {graphic.map(({ id, alt, photo, frame, positionClass, shadow, zoom, position }) => (
          <div key={id} className={`${ITEM_BASE_CLASS} ${positionClass} ${shadow}`}>
            <PhotoFrame
              photo={ProjectImages[photo]}
              frame={ProjectImages[frame]}
              alt={alt}
              zoom={zoom}
              position={position}
              width={FRAME_WIDTH}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default GraphicDesign;