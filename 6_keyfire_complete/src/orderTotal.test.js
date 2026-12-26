import { describe, expect, test } from 'vitest'
import { orderTotal } from './orderTotal.js'

describe('total', () => {
  test.each([
    [1, 189],
    [2, 378],
    [9, 1701],
  ])('%i keyboards cost %i euros', (amount, euros) => {
    expect(orderTotal(amount)).toBe(euros)
  })
})
