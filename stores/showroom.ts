import { create } from 'zustand'
import type { UnitFilters, FilterScope, UnitType, UnitStatus } from '@/types/building'

export type ViewMode = 'building' | 'interior'
export type InteriorView = 'plan' | 'tour360'
export type ViewStage = 'splash' | 'hero' | 'building'
export type UnitDetailTab = 'info' | 'tour' | 'plan'

interface ShowroomStore {
  selectedFloor: string | null
  selectedUnit: string | null
  selectedRoom: string | null
  viewMode: ViewMode
  interiorView: InteriorView
  viewStage: ViewStage
  auroraVideo: string | null
  isTransitioning: boolean
  pendingFilters: UnitFilters
  filters: UnitFilters
  filterScope: FilterScope
  filteredUnitIds: string[]
  filtersApplied: boolean
  setViewStage: (stage: ViewStage) => void
  setAuroraVideo: (video: string | null) => void
  goBack: () => void
  selectFloor: (floorId: string | null) => void
  selectUnit: (unitId: string | null) => void
  setSelectedRoom: (roomId: string | null) => void
  setViewMode: (mode: ViewMode) => void
  setInteriorView: (view: InteriorView) => void
  setTransitioning: (value: boolean) => void
  setPendingFilters: (filters: Partial<UnitFilters>) => void
  setFilterScope: (scope: FilterScope) => void
  applyFilters: (unitIds: string[]) => void
  resetFilters: () => void
  reset: () => void
}

const defaultFilters: UnitFilters = {
  bedrooms: [],
  minArea: 0,
  maxArea: 1000,
  orientations: [],
  priceRange: [0, 10000000],
  types: [],
  statuses: [],
}

export const useShowroomStore = create<ShowroomStore>((set, get) => ({
  selectedFloor: null,
  selectedUnit: null,
  selectedRoom: null,
  viewMode: 'building',
  interiorView: 'plan',
  viewStage: 'splash',
  auroraVideo: null,
  isTransitioning: false,
  pendingFilters: { ...defaultFilters },
  filters: { ...defaultFilters },
  filterScope: 'floor',
  filteredUnitIds: [],
  filtersApplied: false,
  setViewStage: (viewStage) => set({ viewStage }),
  setAuroraVideo: (auroraVideo) => set({ auroraVideo }),
  goBack: () => {
    const current = get().viewStage
    if (current === 'building') set({ viewStage: 'hero' })
  },
  selectFloor: (floorId) => set({ selectedFloor: floorId, selectedUnit: null, selectedRoom: null, viewMode: 'building' }),
  selectUnit: (unitId) => set({ selectedUnit: unitId, selectedRoom: null }),
  setSelectedRoom: (selectedRoom) => set({ selectedRoom }),
  setViewMode: (viewMode) => set({ viewMode, interiorView: 'plan', selectedRoom: null }),
  setInteriorView: (interiorView) => set({ interiorView, selectedRoom: null }),
  setTransitioning: (isTransitioning) => set({ isTransitioning }),
  setPendingFilters: (newFilters) => set((state) => ({
    pendingFilters: { ...state.pendingFilters, ...newFilters },
  })),
  setFilterScope: (filterScope) => set({ filterScope }),
  applyFilters: (unitIds) => {
    const { pendingFilters } = get()
    set({
      filters: { ...pendingFilters },
      filteredUnitIds: unitIds,
      filtersApplied: true,
    })
  },
  resetFilters: () => set({
    pendingFilters: { ...defaultFilters },
    filters: { ...defaultFilters },
    filteredUnitIds: [],
    filtersApplied: false,
  }),
  reset: () => set({
    selectedFloor: null,
    selectedUnit: null,
    selectedRoom: null,
    viewMode: 'building',
    interiorView: 'plan',
    viewStage: 'splash',
    auroraVideo: null,
    isTransitioning: false,
    pendingFilters: { ...defaultFilters },
    filters: { ...defaultFilters },
    filterScope: 'floor',
    filteredUnitIds: [],
    filtersApplied: false,
  }),
}))
