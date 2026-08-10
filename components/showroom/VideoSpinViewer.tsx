'use client'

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
  const heroVideoReady = useShowroomStore((s) => s.heroVideoReady)

  const primaryRef = useRef<HTMLVideoElement>(null)
  const secondaryRef = useRef<HTMLVideoElement>(null)
  const activeIsPrimary = useRef(true)

  const [heroVideoEnded, setHeroVideoEnded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [heroStarted, setHeroStarted] = useState(false)
  const targetIndexRef = useRef(0)
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!primaryRef.current || heroStarted) return
    if (heroVideoEnded) return

    primaryRef.current.src = buildingData.heroVideo!
    primaryRef.current.load()
    primaryRef.current.play().catch(() => {})
    setHeroStarted(true)
  }, [heroVideoReady, heroVideoEnded, buildingData.heroVideo, heroStarted])

  useEffect(() => {
    if (!primaryRef.current) return
    if (heroVideoEnded && !isPlaying) {
      primaryRef.current.pause()
    }
  }, [heroVideoEnded, isPlaying])

  const handleHeroVideoEnd = useCallback(() => {
    setHeroVideoEnded(true)
  }, [])

  const handleVideoEnd = useCallback(() => {
    setCurrentIndex(targetIndexRef.current)
    setIsPlaying(false)
  }, [])

  const playSpinVideo = useCallback((src: string) => {
    const primary = primaryRef.current
    const secondary = secondaryRef.current
    if (!primary || !secondary) return

    const current = activeIsPrimary.current ? primary : secondary
    const next = activeIsPrimary.current ? secondary : primary

    let switched = false

    const startCrossfade = () => {
      if (switched) return
      switched = true
      next.removeEventListener('playing', handlePlaying)

      requestAnimationFrame(() => {
        current.style.transition = 'none'
        next.style.transition = 'none'
        current.style.opacity = '0'
        next.style.opacity = '1'

        setTimeout(() => {
          current.pause()
          current.removeAttribute('src')
          current.load()
          activeIsPrimary.current = !activeIsPrimary.current
        }, 50)
      })
    }

    const handlePlaying = () => {
      startCrossfade()
    }

    next.addEventListener('playing', handlePlaying)
    next.src = src
    next.load()
    next.play().catch(() => {})

    setTimeout(() => {
      if (!switched) startCrossfade()
    }, 3000)
  }, [])

  const handleBuildingClick = useCallback(() => {
    if (isPlaying) return

    const auroraUrl = SPIN_POSITIONS[currentIndex].auroraVideo

    setAuroraVideo(auroraUrl)

    const preloadVideo = document.createElement('video')
    preloadVideo.src = auroraUrl
    preloadVideo.preload = 'auto'
    preloadVideo.muted = true

    let switched = false

    const handleCanPlay = () => {
      if (switched) return
      switched = true
      setViewStage('building')
      preloadVideo.removeEventListener('canplay', handleCanPlay)
      preloadVideo.src = ''
    }

    preloadVideo.addEventListener('canplay', handleCanPlay)
    preloadVideo.load()

    setTimeout(() => {
      if (switched) return
      switched = true
      setViewStage('building')
      preloadVideo.removeEventListener('canplay', handleCanPlay)
      preloadVideo.src = ''
    }, 3000)
  }, [isPlaying, currentIndex, setAuroraVideo, setViewStage])

  const handleSpinForward = useCallback(() => {
    if (isPlaying) return
    const target = getNextIndex(currentIndex, 'forward')
    targetIndexRef.current = target
    setIsPlaying(true)
    playSpinVideo(getSpinVideo(currentIndex, 'forward'))
  }, [isPlaying, currentIndex, playSpinVideo])

  const handleSpinBackward = useCallback(() => {
    if (isPlaying) return
    const target = getNextIndex(currentIndex, 'backward')
    targetIndexRef.current = target
    setIsPlaying(true)
    playSpinVideo(getSpinVideo(currentIndex, 'backward'))
  }, [isPlaying, currentIndex, playSpinVideo])

  const handleDotClick = useCallback(
    (idx: number) => {
      if (isPlaying) return
      const direction: 'forward' | 'backward' = idx > currentIndex ? 'forward' : 'backward'
      targetIndexRef.current = idx
      setIsPlaying(true)
      playSpinVideo(getSpinVideo(currentIndex, direction))
    },
    [isPlaying, currentIndex, playSpinVideo],
  )

  const primaryOnEnded = heroVideoEnded ? handleVideoEnd : handleHeroVideoEnd
  const secondaryOnEnded = handleVideoEnd

  const handlePolygonHover = useCallback((hovered: boolean) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
    if (hovered) {
      setIsHovered(true)
    } else {
      hoverTimeoutRef.current = setTimeout(() => {
        setIsHovered(false)
      }, 200)
    }
  }, [])

  const handlePopupEnter = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
    setIsHovered(true)
  }, [])

  const handlePopupLeave = useCallback(() => {
    setIsHovered(false)
  }, [])

  return (
    <div className="fixed inset-0 z-30 overflow-hidden bg-black">
      <video
        ref={primaryRef}
        autoPlay
        muted
        playsInline
        onEnded={primaryOnEnded}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 1, transition: 'opacity 0.3s ease-in-out' }}
      />
      <video
        ref={secondaryRef}
        muted
        playsInline
        onEnded={secondaryOnEnded}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
      />

      {heroVideoEnded && (
        <>
          <BuildingPolygon
            currentView={currentIndex}
            hovered={isHovered}
            onHover={handlePolygonHover}
            disabled={isPlaying}
          />

          <BuildingPopup
            visible={isHovered}
            buildingName={buildingData.name}
            onEnter={handleBuildingClick}
            onMouseEnter={handlePopupEnter}
            onMouseLeave={handlePopupLeave}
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
