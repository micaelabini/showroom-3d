export interface BuildingData {
  id: string
  name: string
  address: string
  description: string
  amenities: string[]
  logo?: string
  heroVideo?: string
  heroImage?: string
  auroraVideo?: string
  floors: FloorData[]
}

export interface FloorData {
  id: string
  level: number
  name: string
  renderImage?: string
  floorPlanSvg?: string
  hotspots?: HotspotPosition[]
  units: UnitData[]
}

export interface HotspotPosition {
  unitId: string
  x: number
  y: number
}

export interface UnitData {
  id: string
  name: string
  type: UnitType
  area: number
  coveredArea: number
  semiCoveredArea: number
  bedrooms: number
  bathrooms: number
  rooms: number
  price: number
  pricePerM2: number
  currency: string
  expenses: number
  status: UnitStatus
  orientation: string
  view: string
  description: string
  amenities: string[]
  images: string[]
  renders: string[]
  floorPlan?: string
  floorPlanPdf?: string
  characteristics: string[]
  tour360Url?: string | null
  videoUrl?: string | null
  paymentMethod?: string
  constructionProgress?: ConstructionProgress[]
}

export interface ConstructionProgress {
  date: string
  percentage: number
  description?: string
}

export type UnitType = 'studio' | 'apartment' | 'penthouse'
export type UnitStatus = 'available' | 'sold' | 'reserved'
export type FilterScope = 'floor' | 'building'

export interface UnitFilters {
  bedrooms: number[]
  minArea: number
  maxArea: number
  orientations: string[]
  priceRange: [number, number]
  types: UnitType[]
  statuses: UnitStatus[]
}

export interface ShowroomState {
  selectedFloor: string | null
  selectedUnit: string | null
  isTransitioning: boolean
  filters: UnitFilters
  filterScope: FilterScope
  filteredUnitIds: string[]
}
