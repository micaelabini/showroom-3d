'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
// ─── PROYECTO: Reemplazar con datos del nuevo proyecto ───
import { buildingData } from '@/data/building'
import { ShowroomProvider } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import SplashScreen from './SplashScreen'
import HeroView from './HeroView'
import BuildingView from './BuildingView'
import TopActions from './TopActions'
import SideMenu from './SideMenu'
import TopRightActions from './TopRightActions'

function TopActionsContainer({ onMenuClick }: { onMenuClick: () => void }) {
  return <TopActions onMenuClick={onMenuClick} />
}

export default function Showroom() {
  const viewStage = useShowroomStore((s) => s.viewStage)
  const setViewStage = useShowroomStore((s) => s.setViewStage)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (menuOpen) {
          setMenuOpen(false)
        } else if (viewStage === 'building') {
          setViewStage('hero')
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen, viewStage, setViewStage])

  return (
    <ShowroomProvider data={buildingData}>
      <div className="relative h-dvh w-full overflow-hidden bg-zinc-900">
        <AnimatePresence mode="wait">
          {viewStage === 'splash' && (
            <SplashScreen key="splash" onEnter={() => setViewStage('hero')} />
          )}

          {viewStage === 'hero' && (
            <HeroView key="hero" />
          )}

          {viewStage === 'building' && (
            <motion.div
              key="building"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <BuildingView />
            </motion.div>
          )}
        </AnimatePresence>

        {viewStage !== 'splash' && (
          <TopActionsContainer onMenuClick={() => setMenuOpen(true)} />
        )}

        {viewStage === 'hero' && <TopRightActions visible={true} />}

        <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </ShowroomProvider>
  )
}
