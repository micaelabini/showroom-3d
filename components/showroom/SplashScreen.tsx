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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-stone-950"
    >
      {buildingData.heroImage ? (
        <img
          src={buildingData.heroImage}
          alt="Building hero"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
      ) : (
        <div className="absolute inset-0 bg-stone-950" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 80, delay: 0.3 }}
        className="relative z-10 flex flex-col items-center gap-5"
      >
        {buildingData.logo && (
          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20, delay: 0.2 }}
            src={buildingData.logo}
            alt={buildingData.name}
            className="h-20 w-20 rounded-2xl object-cover"
          />
        )}

        <p className="text-subheading text-white/50">{t('brand')}</p>

        <h1 className="text-display text-white text-center max-w-lg">
          {buildingData.name}
        </h1>

        <p className="text-body text-white/60 tracking-wide">{buildingData.address}</p>

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 20, delay: 0.8 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onEnter}
          className="mt-4 rounded-xl bg-brand px-10 py-3.5 text-body font-semibold text-white tracking-wider uppercase transition-colors hover:bg-brand-light"
        >
          {t('enter')}
        </motion.button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-10 text-caption text-white/40 tracking-wider uppercase"
      >
        {buildingData.amenities.length} {t('amenities')} · {buildingData.floors.length - 1}{' '}
        {t('floors')}
      </motion.p>
    </motion.div>
  )
}
