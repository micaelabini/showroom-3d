import { describe, it, expect } from 'vitest'
import { cn, formatPrice, statusColors, statusBg, statusLabels } from './utils'

describe('cn', () => {
  it('merges class names', () => {
    const result = cn('text-red-500', 'text-blue-500')
    expect(result).toBe('text-blue-500')
  })

  it('handles conditional classes', () => {
    const result = cn('base', false && 'hidden', 'extra')
    expect(result).toContain('base')
    expect(result).toContain('extra')
    expect(result).not.toContain('hidden')
  })

  it('handles undefined and null', () => {
    const result = cn('base', undefined, null)
    expect(result).toBe('base')
  })
})

describe('formatPrice', () => {
  it('formats USD price', () => {
    const result = formatPrice(150000, 'es-AR', 'USD')
    expect(result).toContain('150.000')
  })

  it('formats zero price', () => {
    const result = formatPrice(0, 'es-AR', 'USD')
    expect(result).toContain('0')
  })

  it('formats large numbers', () => {
    const result = formatPrice(1000000, 'es-AR', 'USD')
    expect(result).toContain('1.000.000')
  })
})

describe('statusColors', () => {
  it('has colors for all statuses', () => {
    expect(statusColors.available).toBeDefined()
    expect(statusColors.reserved).toBeDefined()
    expect(statusColors.sold).toBeDefined()
  })

  it('returns valid Tailwind classes', () => {
    expect(statusColors.available).toContain('emerald')
    expect(statusColors.reserved).toContain('amber')
    expect(statusColors.sold).toContain('zinc')
  })
})

describe('statusBg', () => {
  it('has backgrounds for all statuses', () => {
    expect(statusBg.available).toBeDefined()
    expect(statusBg.reserved).toBeDefined()
    expect(statusBg.sold).toBeDefined()
  })
})

describe('statusLabels', () => {
  it('has labels for all statuses', () => {
    expect(statusLabels.available).toBe('Disponible')
    expect(statusLabels.reserved).toBe('Reservado')
    expect(statusLabels.sold).toBe('Vendido')
  })
})
