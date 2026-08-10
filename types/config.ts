// ─── PROYECTO: Configuración del showroom ───
// Cada proyecto define su config sin tocar componentes
// Los valores default corresponden al proyecto de ejemplo (Torre Palermo)

import type { SceneModel } from './model'

export interface CameraConfig {
  position: [number, number, number]
  fov: number
  target: [number, number, number]
  minDistance: number
  maxDistance: number
  minPolarAngle: number
  maxPolarAngle: number
  zoomSpeed: number
}

// ─── PROYECTO: Tipos de amenities disponibles ───
// Cada tipo tiene un componente 3D asociado en components/showroom/amenities/
export type AmenityType = 'pool' | 'gym' | 'deck' | 'garden' | 'entrance' | 'parking'

export interface AmenityItem {
  type: AmenityType
  position?: [number, number, number]
  scale?: number
  rotation?: number
}

export interface ShowroomConfig {
  contact: {
    whatsapp: string
    email: string
    phone: string
  }
  geometry: {
    floorHeight: number
    baseY: number
    floorWidth: number
    floorDepth: number
    floorsCount: number
  }
  camera: {
    building: CameraConfig
    plan: {
      position: [number, number, number]
      fov: number
      target: [number, number, number]
    }
    tour360: {
      position: [number, number, number]
      fov: number
      sphericalRadius: number
      lerpFactor: number
      dragSensitivity: number
    }
  }
  layout: {
    baseWidth: number
    baseDepth: number
    gap: number
  }
  theme: {
    background: string
    fogColor: string
    fogNear: number
    fogFar: number
  }
  amenities: AmenityItem[]
  trees: [number, number, number][]
  models: SceneModel[]
  locale: string
}

export const defaultConfig: ShowroomConfig = {
  contact: {
    whatsapp: '3512531620',
    email: 'info@aurora.com',
    phone: '+54 11 3512-5316',
  },
  geometry: {
    floorHeight: 0.8,
    baseY: -1.5,
    floorWidth: 8,
    floorDepth: 6,
    floorsCount: 8,
  },
  camera: {
    building: {
      position: [10, 6, 10],
      fov: 40,
      target: [0, 2, 0],
      minDistance: 3,
      maxDistance: 20,
      minPolarAngle: 0.1,
      maxPolarAngle: Math.PI / 2.1,
      zoomSpeed: -1,
    },
    plan: {
      position: [0, 3.5, 0.001],
      fov: 20,
      target: [0, 0, 0],
    },
    tour360: {
      position: [0, 0.45, 0],
      fov: 65,
      sphericalRadius: 0.2,
      lerpFactor: 0.05,
      dragSensitivity: 0.005,
    },
  },
  layout: {
    baseWidth: 5,
    baseDepth: 4.5,
    gap: 0.06,
  },
  theme: {
    background: '#e5e1dc',
    fogColor: '#e5e1dc',
    fogNear: 18,
    fogFar: 30,
  },
  amenities: [
    { type: 'pool', position: [0, 0, -0.6] },
    { type: 'deck', position: [0, 0, 0] },
    { type: 'garden', position: [-3.2, 0, -2.7] },
    { type: 'garden', position: [3.2, 0, -2.7] },
    { type: 'garden', position: [-3.2, 0, 2.7] },
    { type: 'garden', position: [3.2, 0, 2.7] },
    { type: 'gym', position: [-3.5, 0, -2.4] },
    { type: 'entrance', position: [0, 0, 3.05] },
  ],
  trees: [
    [-5.5, -1.5, -5],
    [5.5, -1.5, -4],
    [-6, -1.5, 4],
    [6, -1.5, 5],
    [-4.5, -1.5, -6],
    [4.5, -1.5, 6],
  ],
  models: [],
  locale: 'es',
}
