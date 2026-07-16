'use client'

import { motion } from 'framer-motion'
import { useShowroomData } from '@/lib/showroom-context'
import { useTranslation } from '@/i18n'

export default function Header() {
  const buildingData = useShowroomData()
  const { t } = useTranslation()

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="flex items-center justify-between px-8 py-5">
        <div>
          <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-400">
            {buildingData.address}
          </p>
          <h1 className="text-lg font-light tracking-tight text-zinc-800">
            {buildingData.name}
          </h1>
        </div>
        <div className="h-px flex-1 mx-6 max-w-48 bg-zinc-200/60 hidden sm:block" />
        <p className="text-[10px] font-medium tracking-[0.15em] uppercase text-zinc-400 hidden sm:block">
          {t('brand')}
        </p>
      </div>
    </motion.header>
  )
}
