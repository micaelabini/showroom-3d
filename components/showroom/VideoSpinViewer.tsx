'use client'

// ─── PROYECTO: VideoSpinViewer ───
// Visor 360° con videos pre-renderizados
// Flujo: hero video → frame final hero → click flecha → video rotación → frame final destino
// El video permanece pausado en su último frame (sin imagen estática separada)
// Sin transiciones, sin indicadores, sin pantallazo
// Polígono del edificio clickeable en cada vista del spin

import { useState, useRef, useEffect, useCallback } from 'react'
import { useShowroomStore } from '@/stores/showroom'
import { useShowroomData } from '@/lib/showroom-context'
import BuildingPolygon from './BuildingPolygon'
import BuildingPopup from './ui/BuildingPopup'
import VideoSpinControls from './VideoSpinControls'
import { SPIN_POSITIONS, getSpinVideo, getNextIndex } from '@/lib/videoSpin'

export default function VideoSpinViewer() {
  const buildingData = useShowroomData()
  const setViewStage = useShowroomStore((s) => s.setViewStage)
  const setAuroraVideo = useShowroomStore((s) => s.setAuroraVideo)
  const selectFloor = useShowroomStore((s) => s.selectFloor)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [heroVideoEnded, setHeroVideoEnded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentVideoSrc, setCurrentVideoSrc] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const targetIndexRef = useRef(0)

  // Un solo useEffect maneja el cambio de src del video
  useEffect(() => {
    if (!videoRef.current) return

    let srcToPlay: string | null | undefined = null

    if (!heroVideoEnded) {
      srcToPlay = buildingData.heroVideo
    } else if (isPlaying && currentVideoSrc) {
      srcToPlay = currentVideoSrc
    } else if (heroVideoEnded) {
      // Estado idle: pausar video y mantener último frame visible
      videoRef.current.pause()
      return
    }

    if (srcToPlay && videoRef.current.src !== srcToPlay) {
      videoRef.current.src = srcToPlay
      videoRef.current.load()
      videoRef.current.play().catch(() => {})
    }
  }, [heroVideoEnded, isPlaying, currentVideoSrc, buildingData.heroVideo])

  const handleHeroVideoEnd = useCallback(() => {
    setHeroVideoEnded(true)
  }, [])

  const handleBuildingClick = useCallback(() => {
    if (isPlaying) return
    // Mapear la vista del spin al piso correspondiente
    // Vista home (0) → piso 1, Vista spin-a (1) → piso 2, Vista spin-b (2) → piso 3
    const floorId = `floor-0${currentIndex + 1}`
    selectFloor(floorId)
    setAuroraVideo(SPIN_POSITIONS[currentIndex].auroraVideo)
    setViewStage('building')
  }, [isPlaying, currentIndex, setAuroraVideo, setViewStage, selectFloor])

  const handleSpinForward = useCallback(() => {
    if (isPlaying) return
    const target = getNextIndex(currentIndex, 'forward')
    targetIndexRef.current = target
    setCurrentVideoSrc(getSpinVideo(currentIndex, 'forward'))
    setIsPlaying(true)
  }, [isPlaying, currentIndex])

  const handleSpinBackward = useCallback(() => {
    if (isPlaying) return
    const target = getNextIndex(currentIndex, 'backward')
    targetIndexRef.current = target
    setCurrentVideoSrc(getSpinVideo(currentIndex, 'backward'))
    setIsPlaying(true)
  }, [isPlaying, currentIndex])

  const handleDotClick = useCallback((idx: number) => {
    if (isPlaying) return
    const direction: 'forward' | 'backward' = idx > currentIndex ? 'forward' : 'backward'
    targetIndexRef.current = idx
    setCurrentVideoSrc(getSpinVideo(currentIndex, direction))
    setIsPlaying(true)
  }, [isPlaying, currentIndex])

  const handleVideoEnd = useCallback(() => {
    setCurrentIndex(targetIndexRef.current)
    setIsPlaying(false)
    // No reseteamos currentVideoSrc - el video queda pausado en su último frame
  }, [])

  return (
    <div className="fixed inset-0 z-30 overflow-hidden bg-black">
      {/* Un solo elemento <video> que permanece visible y pausado en su último frame */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={heroVideoEnded ? handleVideoEnd : handleHeroVideoEnd}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Controles y overlay (solo cuando hero video terminó) */}
      {heroVideoEnded && (
        <>
          <BuildingPolygon
            currentView={currentIndex}
            hovered={isHovered}
            onHover={setIsHovered}
            onClick={handleBuildingClick}
          />

          <BuildingPopup
            visible={isHovered}
            buildingName={buildingData.name}
            onEnter={handleBuildingClick}
          />

          <VideoSpinControls
            currentIndex={currentIndex}
            totalPositions={SPIN_POSITIONS.length}
            isPlaying={isPlaying}
            onSpinForward={handleSpinForward}
            onSpinBackward={handleSpinBackward}
            onDotClick={handleDotClick}
          />
        </>
      )}
    </div>
  )
}
