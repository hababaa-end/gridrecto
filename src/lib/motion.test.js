import { describe, expect, it } from 'vitest'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from './motion'

describe('motion physics constants', () => {
  it('uses editorial easing curve [0.22, 1, 0.36, 1]', () => {
    expect(EASE_EDITORIAL).toEqual([0.22, 1, 0.36, 1])
  })

  it('triggers scroll animations once at 20% visibility', () => {
    expect(VIEWPORT_ONCE).toEqual({ once: true, amount: 0.2 })
  })
})
