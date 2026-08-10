'use client'

// ─── PROYECTO: SideMenu ───
// Panel lateral con todas las opciones de navegación

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Home,
  Building2,
  Layers,
  BarChart3,
  Sparkles,
  Compass,
  Video,
  Camera,
  Calendar,
  MapPin,
  Mail,
  MessageCircle,
  Globe,
  ArrowRight,
} from 'lucide-react'
import { useTranslation, useLocale } from '@/i18n'
import { useShowroomStore } from '@/stores/showroom'
import { cn } from '@/lib/utils'

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

interface SideMenuProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  { id: 'intro', icon: Home, labelKey: 'menu.intro' },
  { id: 'building', icon: Building2, labelKey: 'menu.building' },
  { id: 'floors', icon: Layers, labelKey: 'menu.floors' },
  { id: 'availability', icon: BarChart3, labelKey: 'menu.availability' },
  { id: 'amenities', icon: Sparkles, labelKey: 'menu.amenities' },
  { id: 'tours', icon: Compass, labelKey: 'menu.tours' },
  { id: 'video', icon: Video, labelKey: 'menu.video' },
  { id: 'progress', icon: Camera, labelKey: 'menu.progress' },
  { id: 'appointment', icon: Calendar, labelKey: 'menu.appointment' },
  { id: 'location', icon: MapPin, labelKey: 'menu.location' },
  { id: 'contact', icon: Mail, labelKey: 'menu.contact' },
] as const

function LanguageSelector() {
  const [language, setLanguage] = useLocale()

  return (
    <div className="flex items-center gap-1 rounded-full border border-zinc-200/60 bg-zinc-50/80 p-0.5 backdrop-blur-sm">
      {['es', 'en'].map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={cn(
            'rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-wider transition-colors',
            language === lang ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:text-zinc-700',
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  )
}

export default function SideMenu({ isOpen, onClose }: SideMenuProps) {
  const { t } = useTranslation()
  const setViewStage = useShowroomStore((s) => s.setViewStage)
  const setMenuSection = useShowroomStore((s) => s.setMenuSection)

  const handleMenuItem = (id: string) => {
    onClose()
    if (id === 'intro') {
      setMenuSection(null)
      setViewStage('splash')
    } else if (id === 'building') {
      setMenuSection('building')
      setViewStage('building')
    } else if (id === 'availability') {
      setMenuSection('availability')
      setViewStage('building')
    } else if (id === 'floors') {
      setMenuSection(null)
      setViewStage('building')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            key="panel"
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed left-0 top-0 bottom-0 z-50 flex w-72 flex-col overflow-hidden border-r border-zinc-200/60 bg-white/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-start justify-between border-b border-zinc-200/60 p-5">
              <div>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-400">
                  Menu
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3">
              {menuItems.map(({ id, icon: Icon, labelKey }) => (
                <button
                  key={id}
                  onClick={() => handleMenuItem(id)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {t(labelKey as 'menu.intro')}
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-300" />
                </button>
              ))}
            </nav>

            <div className="border-t border-zinc-200/60 p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-zinc-500">
                  <Globe className="h-3.5 w-3.5" />
                  <span className="text-[10px] font-medium uppercase tracking-wider">Language</span>
                </div>
                <LanguageSelector />
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/60 bg-zinc-50 text-zinc-600 transition-colors hover:bg-zinc-900 hover:text-white"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/60 bg-zinc-50 text-zinc-600 transition-colors hover:bg-zinc-900 hover:text-white"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/60 bg-zinc-50 text-zinc-600 transition-colors hover:bg-emerald-600 hover:text-white"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
