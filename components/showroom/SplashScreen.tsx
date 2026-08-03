'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useShowroomData } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import { useTranslation } from '@/i18n'

interface SplashScreenProps {
  onEnter: () => void
}

export default function SplashScreen({ onEnter }: SplashScreenProps) {
  const buildingData = useShowroomData()
  const { t } = useTranslation()
  const setHeroVideoReady = useShowroomStore((s) => s.setHeroVideoReady)

  useEffect(() => {
    if (!buildingData.heroVideo) return

    const video = document.createElement('video')
    video.src = buildingData.heroVideo
    video.preload = 'auto'
    video.muted = true
    video.playsInline = true

    const handleCanPlay = () => {
      setHeroVideoReady(true)
      video.removeEventListener('canplay', handleCanPlay)
    }

    video.addEventListener('canplay', handleCanPlay)
    video.load()

    return () => {
      video.removeEventListener('canplay', handleCanPlay)
      video.src = ''
    }
  }, [buildingData.heroVideo, setHeroVideoReady])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-zinc-900"
    >
      {buildingData.heroImage ? (
        <img
          src={buildingData.heroImage}
          alt="Building hero"
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
      ) : (
        <div className="absolute inset-0 bg-zinc-900" />
      )}

      <div className="absolute inset-0 bg-black/40" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        {buildingData.logo && (
          <img
            src={buildingData.logo}
            alt={buildingData.name}
            className="h-24 w-24 rounded-full object-cover ring-2 ring-white/20"
          />
        )}

        <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-white/70">
          {t('brand')}
        </p>

        <h1 className="text-5xl font-light tracking-tight text-white sm:text-6xl md:text-7xl">
          {buildingData.name}
        </h1>

        <div className="h-px w-16 bg-white/30" />

        <p className="text-sm font-light text-white/80 tracking-wide">
          {buildingData.address}
        </p>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1, ease: 'easeOut' }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onEnter}
          className="mt-4 rounded-full border border-white/40 bg-white/10 px-10 py-3 text-sm font-medium text-white tracking-wider uppercase backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-zinc-900 hover:border-white"
        >
          {t('enter')}
        </motion.button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="absolute bottom-10 text-[10px] font-light text-white/60 tracking-wider uppercase"
      >
        {buildingData.amenities.length} {t('amenities')} · {buildingData.floors.length - 1} {t('floors')}
      </motion.p>
    </motion.div>
  )
}
