// ─── PROYECTO: Generador procedural de layouts de unidades ───
// Las dimensiones base (W, D, G) se pueden parametrizar via config
// Para un nuevo proyecto, adjusta estos valores o pásalos como parámetros

export interface Room {
  id: string
  name: string
  type: 'living' | 'bedroom' | 'bathroom' | 'kitchen' | 'hallway'
  x: number
  z: number
  width: number
  depth: number
  color: string
}

const roomColors: Record<Room['type'], string> = {
  living: '#e8d5c4',
  bedroom: '#b8c9e8',
  bathroom: '#b8e0d4',
  kitchen: '#d4c9b8',
  hallway: '#e8e5e0',
}

const roomLabels: Record<Room['type'], string> = {
  living: 'Living / Comedor',
  bedroom: 'Dormitorio',
  bathroom: 'Baño',
  kitchen: 'Cocina',
  hallway: 'Pasillo',
}

function room(
  id: string,
  type: Room['type'],
  x: number,
  z: number,
  w: number,
  d: number,
  index?: number,
): Room {
  const name =
    type === 'bedroom'
      ? `Dormitorio ${index ?? 1}`
      : type === 'bathroom' && index
        ? `Baño ${index}`
        : roomLabels[type]
  return { id, name, type, x, z, width: w, depth: d, color: roomColors[type] }
}

interface LayoutConfig {
  baseWidth?: number
  baseDepth?: number
  gap?: number
}

const DEFAULT_LAYOUT: Required<LayoutConfig> = {
  baseWidth: 5,
  baseDepth: 4.5,
  gap: 0.06,
}

export function generateUnitLayout(
  bedrooms: number,
  bathrooms: number,
  config?: LayoutConfig,
): Room[] {
  const W = config?.baseWidth ?? DEFAULT_LAYOUT.baseWidth
  const D = config?.baseDepth ?? DEFAULT_LAYOUT.baseDepth
  const G = config?.gap ?? DEFAULT_LAYOUT.gap
  const rooms: Room[] = []
  let count = 0

  const colW = W / 2 - G

  // Left column always: living (top) + kitchen (bottom)
  const livingH = D * 0.55 - G
  rooms.push(room('living', 'living', -W / 2 + G, D / 2 - G, colW, livingH))
  const kitchenH = D * 0.45 - G
  rooms.push(
    room('kitchen', 'kitchen', -W / 2 + G, -D / 2 + G + (livingH + 2 * G) * 0, colW, kitchenH),
  )

  // Right column: bedrooms + bathrooms
  const rightX = G
  const rightW = W / 2 - G * 2

  if (bedrooms === 1) {
    const bedH = D * 0.65 - G
    count++
    rooms.push(room('bed-1', 'bedroom', rightX, D / 2 - G, rightW, bedH, count))
    const bathH = D * 0.35 - G
    rooms.push(room('bath-1', 'bathroom', rightX, -D / 2 + G, rightW, bathH, 1))
  } else if (bedrooms === 2) {
    const bedH = D * 0.4 - G
    count++
    rooms.push(room('bed-1', 'bedroom', rightX, D / 2 - G, rightW, bedH, count))
    const midH = D * 0.3 - G
    count++
    rooms.push(room('bed-2', 'bedroom', rightX, D / 2 - G - (bedH + G), rightW * 0.55, midH, count))
    const bathH = D * 0.3 - G
    rooms.push(
      room(
        'bath-1',
        'bathroom',
        rightX + (rightW * 0.55 + G),
        D / 2 - G - (bedH + G),
        rightW * 0.45,
        bathH,
        1,
      ),
    )
    const botH = D * 0.3 - G
    rooms.push(room('hall', 'hallway', rightX, -D / 2 + G, rightW, botH))
  } else if (bedrooms >= 3) {
    const bedH = D * 0.35 - G
    count++
    rooms.push(room('bed-1', 'bedroom', rightX, D / 2 - G, rightW, bedH, count))
    count++
    rooms.push(room('bed-2', 'bedroom', rightX, D / 2 - G - (bedH + G), rightW * 0.5, bedH, count))
    count++
    rooms.push(
      room(
        'bed-3',
        'bedroom',
        rightX + (rightW * 0.5 + G),
        D / 2 - G - (bedH + G),
        rightW * 0.5,
        bedH,
        count,
      ),
    )
    const bathH = D * 0.2 - G
    rooms.push(room('bath-1', 'bathroom', rightX, -D / 2 + G, rightW * 0.5, bathH, 1))
    if (bathrooms > 1) {
      rooms.push(
        room('bath-2', 'bathroom', rightX + (rightW * 0.5 + G), -D / 2 + G, rightW * 0.5, bathH, 2),
      )
    }
  }

  return rooms
}
