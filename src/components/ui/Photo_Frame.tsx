import { memo, type CSSProperties } from 'react';

type PhotoFrameProps = {
  photo: string;
  frame: string;
  alt?: string;
  zoom?: number;
  position?: string;
  width?: string;
  className?: string;
};

// Réglages du masque identiques pour tous les cadres : créés une seule fois,
// et non recréés à chaque rendu.
const MASK_STYLE: CSSProperties = {
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskPosition: 'center',
  WebkitMaskPosition: 'center',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskMode: 'alpha',
};

function Photo_Frame({
  photo,
  frame,
  alt = '',
  zoom = 1,
  position = 'center',
  width = '360px',
  className = '',
}: PhotoFrameProps) {
  const maskUrl = `url("${frame}")`;

  return (
    <div
      className={`aspect-square overflow-hidden ${className}`}
      style={{
        width,
        maskImage: maskUrl,
        WebkitMaskImage: maskUrl,
        ...MASK_STYLE,
      }}
    >
      <img
        src={photo}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover"
        style={{
          objectPosition: position,
          // Pas de transform si le zoom vaut 1 : évite une couche GPU inutile
          transform: zoom === 1 ? undefined : `scale(${zoom})`,
        }}
      />
    </div>
  );
}

// memo : le cadre ne se redessine que si ses propriétés changent
export default memo(Photo_Frame);