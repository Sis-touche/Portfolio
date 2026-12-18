import React from 'react'

function Icons_gradient({icon}:{icon:React.ReactNode}) {
  return (
    <div>
    <svg width={0} height={0} style={{ position: "absolute" }}>
            <defs>
            <linearGradient id="peak-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8E30D6" />
                <stop offset="100%" stopColor="#0A358C" />
            </linearGradient>
            </defs>
        </svg>

        <div className=" [&>svg]:fill-[url(#peak-gradient)]">
            {icon}
        </div>
    </div>
  )
}

export default Icons_gradient