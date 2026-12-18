
import React from 'react'

type PhotoFrameProps = {
  photo: string
  frame: string
  alt?: string
  zoom?: number
  position?: string
  width?: string
  className?: string
}

function Photo_Frame({
  photo,
  frame,
  alt = '',
  zoom = 1,
  position = 'center',
  width = '360px',
  className = ''
}: PhotoFrameProps) {

  return (
    <div
      className={`aspect-square overflow-hidden ${className}`}
      style={{
        width,

        maskImage: `url("${frame}")`,
        WebkitMaskImage: `url("${frame}")`,

        maskSize: '100% 100%',
        WebkitMaskSize: '100% 100%',

        maskPosition: 'center',
        WebkitMaskPosition: 'center',

        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',

        maskMode: 'alpha',
      }}
    >
      <img
        src={photo}
        alt={alt}
        draggable={false}
        className="
          w-full h-full object-cover
          transition-transform duration-500
        "
        style={{
          objectPosition: position,
          transform: `scale(${zoom})`
        }}
      />
    </div>
  )
}

export default Photo_Frame
