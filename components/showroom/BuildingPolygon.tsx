'use client'

// ─── PROYECTO: BuildingPolygon ───
// Polígonos del edificio para cada vista del spin 360°
// Se muestra el polígono correcto según currentIndex
// Click y hover en el polígono para abrir popup

import { useState } from 'react'

interface BuildingPolygonProps {
  currentView: number
  hovered: boolean
  onHover: (h: boolean) => void
  onClick: () => void
}

// Puntos de los polígonos extraídos de los SVGs
// Cada vista tiene su propio polígono que define el contorno del edificio
const POLYGON_POINTS = [
  // Home (índice 0) - extraído de home.svg
  '1154,782 1092,744 1106,197 1066,192 1066,178 1059,178 1059,162 1034,161 1034,158 1018,158 1018,160 1012,160 1012,126 954,124 898,124 894,126 894,177 852,178 864,762 864,788 910,823 910,858 915,863 916,979 986,979 997,993 1150,941 1151,874',
  // Spin A (índice 1) - extraído de spin-a-polygon.svg
  '945,944 1194,787 1197,706 1122,683 1138,193 1100,194 1100,179 1074,179 1074,168 1044,168 1045,124 916,125 916,160 898,160 898,157 880,157 880,160 859,162 859,192 818,195 832,742 765,771 770,905 787,909 924,985 924,956',
  // Spin B (índice 2) - extraído de spin-b-polygon.svg
  '1066,950 1068,878 1072,691 1051,691 1051,685 1049,685 1049,674 1052,674 1052,662 1049,662 1049,652 1053,652 1053,639 1050,639 1050,627 1053,627 1053,611 1050,611 1050,603 1053,603 1053,593 1050,593 1050,579 1053,579 1053,567 1050,567 1050,555 1054,555 1054,543 1050,543 1050,529 1054,529 1054,515 1050,515 1050,506 1054,506 1054,493 1050,493 1050,481 1055,481 1055,471 1051,471 1051,456 1056,456 1056,438 1052,438 1052,430 1056,430 1056,418 1052,418 1052,405 1057,405 1057,392 1053,392 1053,378 1057,378 1057,366 1053,366 1053,352 1058,352 1058,342 1054,342 1054,330 1058,330 1058,319 1054,319 1054,299 1059,299 1059,288 1056,288 1056,273 1059,273 1059,264 1056,264 1056,243 1057,180 994,180 994,156 989,156 989,126 925,126 913,129 913,179 858,179 840,186 840,201 830,208 842,746 796,869 800,1017 904,1025 919,943',
]

export default function BuildingPolygon({ currentView, hovered, onHover, onClick }: BuildingPolygonProps) {
  const [polygonHovered, setPolygonHovered] = useState(false)

  const isHovered = hovered || polygonHovered
  const points = POLYGON_POINTS[currentView] || POLYGON_POINTS[0]

  return (
    <svg
      viewBox="0 0 1920 1080"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <polygon
        points={points}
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
  )
}
