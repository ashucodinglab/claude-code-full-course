import { describe, expect, test } from 'vitest'
import { checkOrder } from './checkOrder.js'

const good = { name: 'Test Person', email: 'test@example.com', amount: 1 }

describe('form check', () => {
  test('a good order passes', () => {
    expect(checkOrder(good)).toEqual({})
  })

  test('an empty name is refused', () => {
    expect(checkOrder({ ...good, name: '' })).toHaveProperty('name')
  })

  test('a wrong email is refused', () => {
    expect(checkOrder({ ...good, email: 'test@example' })).toHaveProperty('email')
  })

  test('nine keyboards, the highest amount, pass', () => {
    expect(checkOrder({ ...good, amount: 9 })).toEqual({})
  })

  test.each([0, 10, 2.5])('amount %s is refused', (amount) => {
    expect(checkOrder({ ...good, amount })).toHaveProperty('amount')
  })
})
