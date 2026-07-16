'use client'

// ─── PROYECTO: Wrapper de amenities 3D ───
// Usa AmenityRenderer que lee la config para renderizar cada amenity
// Para agregar/quitar amenities, modificar config.amenities en types/config.ts

import AmenityRenderer from './amenities'

export default function BuildingAmenities() {
  return <AmenityRenderer />
}
