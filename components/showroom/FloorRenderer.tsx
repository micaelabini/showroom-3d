'use client'

import { useState, useEffect, useRef } from 'react'
import { useShowroomData } from '@/lib/showroom-context'

interface FloorRendererProps {
  floorId: string | null
  onReady?: () => void
}

export default function FloorRenderer({ floorId, onReady }: FloorRendererProps) {
  const buildingData = useShowroomData()
  const floor = floorId ? buildingData.floors.find((f) => f.id === floorId) : null

  const [currentImage, setCurrentImage] = useState<{ src: string; alt: string } | null>(null)
  const prevFloorIdRef = useRef<string | null>(null)
  const readyCalledRef = useRef(false)

  useEffect(() => {
    if (!floor?.renderImage) return
    if (floorId === prevFloorIdRef.current) return

    prevFloorIdRef.current = floorId

    const renderImage = floor.renderImage
    const img = new Image()
    img.src = renderImage
    img.onload = () => {
      const draw = () => {
        setCurrentImage({ src: renderImage, alt: floor.name })
        if (!readyCalledRef.current) {
          readyCalledRef.current = true
          onReady?.()
        }
      }
      if (typeof img.decode === 'function') {
        img.decode().then(draw).catch(draw)
      } else {
        draw()
      }
    }
  }, [floorId, floor?.renderImage, floor?.name, onReady])

  if (!currentImage) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-900">
        <p className="text-sm text-zinc-500">Cargando...</p>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-zinc-900">
      <img
        src={currentImage.src}
        alt={currentImage.alt}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
    </div>
  )
}
