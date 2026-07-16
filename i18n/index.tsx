'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { useShowroomConfig } from '@/lib/showroom-context'
import { en, type TranslationKey } from './en'
import { es } from './es'

const dictionaries: Record<string, Record<string, string | ((n: number) => string)>> = { en, es }

type TFunction = (key: TranslationKey, ...args: unknown[]) => string

interface LanguageContextValue {
  locale: string
  setLocale: (lang: string) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const config = useShowroomConfig()
  const [locale, setLocale] = useState(config.locale)

  const value = useMemo(() => ({ locale, setLocale }), [locale])

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    return { locale: 'es', setLocale: () => {} }
  }
  return ctx
}

export function useTranslation(): { t: TFunction; locale: string } {
  const { locale } = useLanguage()

  const dict = useMemo(() => {
    return dictionaries[locale] ?? dictionaries.es
  }, [locale])

  const t = useMemo(() => {
    return (key: TranslationKey, ...args: unknown[]): string => {
      const value = dict[key]
      if (typeof value === 'function') {
        return (value as (n: number) => string)(args[0] as number)
      }
      return (typeof value === 'string' ? value : key) as string
    }
  }, [dict])

  return { t, locale }
}

export function useLocale(): [string, (lang: string) => void] {
  const { locale, setLocale } = useLanguage()
  return [locale, setLocale]
}
