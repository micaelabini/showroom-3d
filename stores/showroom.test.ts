import { describe, it, expect, beforeEach } from 'vitest'
import { useShowroomStore } from './showroom'

beforeEach(() => {
  useShowroomStore.getState().reset()
})

describe('showroom store', () => {
  describe('initial state', () => {
    it('has correct defaults', () => {
      const state = useShowroomStore.getState()
      expect(state.selectedFloor).toBeNull()
      expect(state.selectedUnit).toBeNull()
      expect(state.viewStage).toBe('splash')
      expect(state.menuSection).toBeNull()
      expect(state.isTransitioning).toBe(false)
      expect(state.filtersApplied).toBe(false)
    })
  })

  describe('setViewStage', () => {
    it('updates viewStage', () => {
      useShowroomStore.getState().setViewStage('hero')
      expect(useShowroomStore.getState().viewStage).toBe('hero')
    })
  })

  describe('setMenuSection', () => {
    it('updates menuSection', () => {
      useShowroomStore.getState().setMenuSection('building')
      expect(useShowroomStore.getState().menuSection).toBe('building')
    })

    it('can set to null', () => {
      useShowroomStore.getState().setMenuSection('availability')
      useShowroomStore.getState().setMenuSection(null)
      expect(useShowroomStore.getState().menuSection).toBeNull()
    })
  })

  describe('selectFloor', () => {
    it('sets selectedFloor and clears selectedUnit', () => {
      useShowroomStore.getState().selectUnit('unit-1a')
      useShowroomStore.getState().selectFloor('floor-01')
      const state = useShowroomStore.getState()
      expect(state.selectedFloor).toBe('floor-01')
      expect(state.selectedUnit).toBeNull()
    })
  })

  describe('selectUnit', () => {
    it('sets selectedUnit', () => {
      useShowroomStore.getState().selectUnit('unit-1a')
      expect(useShowroomStore.getState().selectedUnit).toBe('unit-1a')
    })

    it('clears selectedUnit with null', () => {
      useShowroomStore.getState().selectUnit('unit-1a')
      useShowroomStore.getState().selectUnit(null)
      expect(useShowroomStore.getState().selectedUnit).toBeNull()
    })
  })

  describe('setAuroraVideo', () => {
    it('sets auroraVideo and resets auroraReady', () => {
      useShowroomStore.getState().setAuroraReady(true)
      useShowroomStore.getState().setAuroraVideo('/media/test.mp4')
      const state = useShowroomStore.getState()
      expect(state.auroraVideo).toBe('/media/test.mp4')
      expect(state.auroraReady).toBe(false)
    })
  })

  describe('applyFilters', () => {
    it('stores filters and unit IDs', () => {
      useShowroomStore.getState().applyFilters(['unit-1a', 'unit-1b'])
      const state = useShowroomStore.getState()
      expect(state.filteredUnitIds).toEqual(['unit-1a', 'unit-1b'])
      expect(state.filtersApplied).toBe(true)
    })
  })

  describe('resetFilters', () => {
    it('clears all filter state', () => {
      useShowroomStore.getState().applyFilters(['unit-1a'])
      useShowroomStore.getState().resetFilters()
      const state = useShowroomStore.getState()
      expect(state.filteredUnitIds).toEqual([])
      expect(state.filtersApplied).toBe(false)
    })
  })

  describe('reset', () => {
    it('resets all state to defaults', () => {
      useShowroomStore.getState().setViewStage('building')
      useShowroomStore.getState().selectFloor('floor-01')
      useShowroomStore.getState().selectUnit('unit-1a')
      useShowroomStore.getState().setMenuSection('availability')

      useShowroomStore.getState().reset()

      const state = useShowroomStore.getState()
      expect(state.viewStage).toBe('splash')
      expect(state.selectedFloor).toBeNull()
      expect(state.selectedUnit).toBeNull()
      expect(state.menuSection).toBeNull()
    })
  })
})
