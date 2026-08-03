'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { buildingData } from '@/data/building'
import { ShowroomProvider } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import SplashScreen from './SplashScreen'
import VideoSpinViewer from './VideoSpinViewer'
import BuildingView from './BuildingView'
import TopActions from './TopActions'
import SideMenu from './SideMenu'
import TopRightActions from './TopRightActions'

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
        <AnimatePresence>
          {viewStage === 'splash' && (
            <SplashScreen key="splash" onEnter={() => setViewStage('hero')} />
          )}

          {viewStage === 'hero' && (
            <VideoSpinViewer key="hero" />
          )}

          {viewStage === 'building' && (
            <BuildingView key="building" />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {viewStage !== 'splash' && (
            <motion.div
              key="top-actions"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <TopActions onMenuClick={() => setMenuOpen(true)} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {viewStage === 'hero' && (
            <motion.div
              key="top-right-actions"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <TopRightActions visible={true} />
            </motion.div>
          )}
        </AnimatePresence>

        <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </ShowroomProvider>
  )
}
