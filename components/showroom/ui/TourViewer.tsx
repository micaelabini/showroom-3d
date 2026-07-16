'use client'

// ─── PROYECTO: TourViewer ───
// Visor de tour 360° dentro del panel de detalles del departamento
// Se muestra cuando se hace click en el tab "Tour"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Maximize2, Compass, Volume2, VolumeX } from 'lucide-react'

interface TourViewerProps {
  tourUrl: string
  unitName: string
}

export default function TourViewer({ tourUrl, unitName }: TourViewerProps) {
  const [isMuted, setIsMuted] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="relative w-full h-48 rounded-xl overflow-hidden bg-zinc-100"
    >
      <iframe
        src={tourUrl}
        className="w-full h-full border-0"
        allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer"
        allowFullScreen
        title={`Tour 360° - ${unitName}`}
      />

      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
          <Compass className="h-3 w-3" />
          Tour 360°
        </div>
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80 transition-colors"
            aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={() => {
              if (document.fullscreenElement) {
                document.exitFullscreen()
              } else {
                document.documentElement.requestFullscreen()
              }
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80 transition-colors"
            aria-label="Pantalla completa"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
