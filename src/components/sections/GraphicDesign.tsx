
import React from 'react'

import GraphicProject from './Graphic_project'
import Photo_Frame from '../ui/Photo_Frame'

import glass_woman from '../../assets/photo_frame/glass_woman.png'
import cadre1 from '../../assets/photo_frame/Cadre.svg'
import cadre2 from '../../assets/photo_frame/Cadre.png'
import hair from '../../assets/photo_frame/hair.png'
import cadre3 from '../../assets/photo_frame/Cadre3.png'
import cadre4 from '../../assets/photo_frame/Cadre4.png'
import sandratra from '../../assets/photo_frame/sandratra.png'
import p11b from '../../assets/photo_frame/p11b.png'

function GraphicDesign() {

  const frames = [
    {
      photo: glass_woman,
      frame: cadre1,
      alt: 'Glass Woman',
      zoom: 0.7,
      position: 'top',
      positionClass: 'left-[0%] z-10',
      shadow: 'drop-shadow-[0_10px_25px_rgba(147,51,234,0.4)]'
    },
    {
      photo: hair,
      frame: cadre2,
      alt: 'Haircut',
      zoom: 1.1,
      position: '120% 20%',
      positionClass: 'left-[20%] z-20',
      shadow: 'drop-shadow-[0_10px_25px_rgba(59,130,246,0.4)]'
    },
    {
      photo: sandratra,
      frame: cadre3,
      alt: 'Sandratra',
      zoom: 0.8,
      position: '80% 50%',
      positionClass: 'left-[40%] z-30',
      shadow: 'drop-shadow-[0_10px_25px_rgba(147,51,234,0.4)]'
    },
    {
      photo: p11b,
      frame: cadre4,
      alt: 'P11B',
      zoom: 0.77,
      position: 'center',
      positionClass: 'left-[60%] z-20',
      shadow: 'drop-shadow-[0_10px_25px_rgba(59,130,246,0.4)]'
    }
  ]

  return (
    <section className="
      grid grid-cols-1 lg:grid-cols-2
      items-center gap-8 lg:gap-5
      w-full
    ">

      {/* Graphic project description */}
      <GraphicProject />

      {/* Image composition */}
      <div className="
        relative w-full
        min-h-[320px] sm:min-h-[400px] lg:min-h-[450px]
        flex items-center
        overflow-visible
      ">

        {frames.map((item) => (

          <div
            key={item.alt}
            className={`
              absolute top-1/2
              -translate-y-1/2
              ${item.positionClass}
              ${item.shadow}
              transition-all duration-500 ease-out
              hover:z-50
              hover:scale-110
              hover:-translate-y-[55%]
            `}
          >

            <Photo_Frame
              photo={item.photo}
              frame={item.frame}
              alt={item.alt}
              zoom={item.zoom}
              position={item.position}
              width="clamp(145px, 23vw, 290px)"
            />

          </div>

        ))}

      </div>

    </section>
  )
}

export default GraphicDesign
