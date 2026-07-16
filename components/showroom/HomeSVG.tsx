'use client'

// ─── PROYECTO: HomeSVG ───
// Imagen del edificio de fondo + polígono interactivo
// El hover y click SOLO funcionan sobre el polígono del edificio

import { useState } from 'react'

interface HomeSVGProps {
  hovered: boolean
  onHover: (h: boolean) => void
  onClick: () => void
}

export default function HomeSVG({ hovered, onHover, onClick }: HomeSVGProps) {
  const [polygonHovered, setPolygonHovered] = useState(false)

  const isHovered = hovered || polygonHovered

  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        src="/media/home-img.jpg"
        alt="Building background"
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        draggable={false}
      />

      <svg
        viewBox="0 0 1920 1080"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <polygon
          points="1154,782 1092,744 1106,197 1066,192 1066,178 1059,178 1059,162 1034,161 1034,158 1018,158 1018,160 1012,160 1012,126 954,124 898,124 894,126 894,177 852,178 864,762 864,788 910,823 910,858 915,863 916,979 986,979 997,993 1150,941 1151,874"
          fill={isHovered ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0)'}
          stroke={isHovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0)'}
          strokeWidth="2"
          onMouseEnter={() => {
            setPolygonHovered(true)
            onHover(true)
          }}
          onMouseLeave={() => {
            setPolygonHovered(false)
            onHover(false)
          }}
          onClick={onClick}
          style={{ transition: 'fill 0.1s, stroke 0.1s', cursor: 'pointer' }}
        />
      </svg>
    </div>
  )
}
