// ─── PROYECTO: Video Spin 360° ───
// Lógica de navegación entre las 3 vistas del edificio
// Cada vista tiene un video de avance y uno de retroceso
// El video del home se reproduce al ingresar al edificio
// Los videos de spin se reproducen solo cuando el usuario hace click
//
// Orden de vistas:
// 0: home → 1: spin-a → 2: spin-b → 0: home (vuelve)
// Videos de avance: home→spin-a usa spin-avance-a, spin-a→spin-b usa spin-avance-b, spin-b→home usa spin-avance-c

export interface SpinPosition {
  id: 'home' | 'spin-a' | 'spin-b'
  forwardVideo: string
  backwardVideo: string
  auroraVideo: string
}

export const SPIN_POSITIONS: SpinPosition[] = [
  {
    id: 'home',
    forwardVideo: '/media/spin-avance-a.mp4',   // home → spin-a
    backwardVideo: '/media/spin-retroceso-c.mp4', // home ← spin-b (retroceso)
    auroraVideo: '/media/aurora-01-top.mp4',
  },
  {
    id: 'spin-a',
    forwardVideo: '/media/spin-avance-b.mp4',   // spin-a → spin-b
    backwardVideo: '/media/spin-retroceso-a.mp4', // spin-a ← home (retroceso)
    auroraVideo: '/media/aurora-02-top.mp4',
  },
  {
    id: 'spin-b',
    forwardVideo: '/media/spin-avance-c.mp4',   // spin-b → home
    backwardVideo: '/media/spin-retroceso-b.mp4', // spin-b ← spin-a (retroceso)
    auroraVideo: '/media/aurora-03-top.mp4',
  },
]

export function getSpinVideo(index: number, direction: 'forward' | 'backward'): string {
  return direction === 'forward'
    ? SPIN_POSITIONS[index].forwardVideo
    : SPIN_POSITIONS[index].backwardVideo
}

export function getNextIndex(index: number, direction: 'forward' | 'backward'): number {
  if (direction === 'forward') {
    return (index + 1) % SPIN_POSITIONS.length
  }
  return (index - 1 + SPIN_POSITIONS.length) % SPIN_POSITIONS.length
}
