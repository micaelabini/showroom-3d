import { describe, it, expect } from 'vitest'
import { SPIN_POSITIONS, getSpinVideo, getNextIndex } from './videoSpin'

describe('SPIN_POSITIONS', () => {
  it('has 3 positions', () => {
    expect(SPIN_POSITIONS).toHaveLength(3)
  })

  it('has correct IDs', () => {
    expect(SPIN_POSITIONS[0].id).toBe('home')
    expect(SPIN_POSITIONS[1].id).toBe('spin-a')
    expect(SPIN_POSITIONS[2].id).toBe('spin-b')
  })

  it('each position has forward, backward, and aurora videos', () => {
    SPIN_POSITIONS.forEach((pos) => {
      expect(pos.forwardVideo).toBeTruthy()
      expect(pos.backwardVideo).toBeTruthy()
      expect(pos.auroraVideo).toBeTruthy()
    })
  })
})

describe('getSpinVideo', () => {
  it('returns forward video for forward direction', () => {
    const video = getSpinVideo(0, 'forward')
    expect(video).toBe(SPIN_POSITIONS[0].forwardVideo)
  })

  it('returns backward video for backward direction', () => {
    const video = getSpinVideo(0, 'backward')
    expect(video).toBe(SPIN_POSITIONS[0].backwardVideo)
  })

  it('returns correct video for each position', () => {
    for (let i = 0; i < SPIN_POSITIONS.length; i++) {
      expect(getSpinVideo(i, 'forward')).toBe(SPIN_POSITIONS[i].forwardVideo)
      expect(getSpinVideo(i, 'backward')).toBe(SPIN_POSITIONS[i].backwardVideo)
    }
  })
})

describe('getNextIndex', () => {
  it('cycles forward through positions', () => {
    expect(getNextIndex(0, 'forward')).toBe(1)
    expect(getNextIndex(1, 'forward')).toBe(2)
    expect(getNextIndex(2, 'forward')).toBe(0) // wraps around
  })

  it('cycles backward through positions', () => {
    expect(getNextIndex(2, 'backward')).toBe(1)
    expect(getNextIndex(1, 'backward')).toBe(0)
    expect(getNextIndex(0, 'backward')).toBe(2) // wraps around
  })

  it('always returns a valid index', () => {
    for (let i = 0; i < 10; i++) {
      const nextFwd = getNextIndex(i % 3, 'forward')
      const nextBwd = getNextIndex(i % 3, 'backward')
      expect(nextFwd).toBeGreaterThanOrEqual(0)
      expect(nextFwd).toBeLessThan(SPIN_POSITIONS.length)
      expect(nextBwd).toBeGreaterThanOrEqual(0)
      expect(nextBwd).toBeLessThan(SPIN_POSITIONS.length)
    }
  })
})
