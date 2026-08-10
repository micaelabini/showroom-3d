'use client'

import { createContext, useContext, useMemo, type ReactNode } from 'react'
import type { BuildingData, FloorData, UnitData } from '@/types/building'
import type { ShowroomConfig } from '@/types/config'
import { defaultConfig } from '@/types/config'
import { LanguageProvider } from '@/i18n'

const BuildingDataContext = createContext<BuildingData | null>(null)
const ConfigContext = createContext<ShowroomConfig>(defaultConfig)

interface ShowroomProviderProps {
  data: BuildingData
  config?: Partial<ShowroomConfig>
  children: ReactNode
}

function mergeConfig(partial?: Partial<ShowroomConfig>): ShowroomConfig {
  if (!partial) return defaultConfig
  return {
    contact: { ...defaultConfig.contact, ...partial.contact },
    geometry: { ...defaultConfig.geometry, ...partial.geometry },
    camera: {
      building: { ...defaultConfig.camera.building, ...partial.camera?.building },
      plan: { ...defaultConfig.camera.plan, ...partial.camera?.plan },
      tour360: { ...defaultConfig.camera.tour360, ...partial.camera?.tour360 },
    },
    layout: { ...defaultConfig.layout, ...partial.layout },
    theme: { ...defaultConfig.theme, ...partial.theme },
    amenities: partial.amenities ?? defaultConfig.amenities,
    trees: partial.trees ?? defaultConfig.trees,
    models: partial.models ?? defaultConfig.models,
    locale: partial.locale ?? defaultConfig.locale,
  }
}

// ─── PROYECTO: Este Provider distribuye datos + config del edificio ───
// Para un nuevo proyecto, cambiar `data` y opcionalmente `config` en Showroom.tsx
export function ShowroomProvider({ data, config, children }: ShowroomProviderProps) {
  const mergedConfig = useMemo(() => mergeConfig(config), [config])

  return (
    <ConfigContext.Provider value={mergedConfig}>
      <BuildingDataContext.Provider value={data}>
        <LanguageProvider>{children}</LanguageProvider>
      </BuildingDataContext.Provider>
    </ConfigContext.Provider>
  )
}

function useBuildingData(): BuildingData {
  const ctx = useContext(BuildingDataContext)
  if (!ctx) {
    throw new Error('useShowroomData must be used within a ShowroomProvider')
  }
  return ctx
}

// ─── PROYECTO: Hook que retorna los datos del edificio (nombre, address, amenities, pisos) ───
export function useShowroomData(): BuildingData {
  return useBuildingData()
}

// ─── PROYECTO: Hook que retorna la configuración del showroom (geometría, cámara, tema, locale) ───
export function useShowroomConfig(): ShowroomConfig {
  return useContext(ConfigContext)
}

// ─── PROYECTO: Hook que busca una unidad por ID ───
export function useUnit(unitId: string | null): UnitData | null {
  const data = useBuildingData()
  return useMemo(() => {
    if (!unitId) return null
    return data.floors.flatMap((f) => f.units).find((u) => u.id === unitId) ?? null
  }, [data, unitId])
}

// ─── PROYECTO: Hook que busca un piso por ID ───
export function useFloor(floorId: string | null): FloorData | null {
  const data = useBuildingData()
  return useMemo(() => {
    if (!floorId) return null
    return data.floors.find((f) => f.id === floorId) ?? null
  }, [data, floorId])
}
