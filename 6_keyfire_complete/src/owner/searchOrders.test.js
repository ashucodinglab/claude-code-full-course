import { describe, expect, test } from 'vitest'
import { searchOrders } from './searchOrders.js'

const orders = [
  { id: 1003, customer_name: 'Sam Demo', email: 'sam@example.com', status: 'new' },
  { id: 1002, customer_name: 'Kim Sample', email: 'kim@example.org', status: 'packed' },
  { id: 1001, customer_name: 'Alex Test', email: 'at@test.example', status: 'sent' },
]

const found = (text, status = 'all') => searchOrders(orders, text, status).map((order) => order.id)

describe('search', () => {
  test('no text and all statuses show everything', () => {
    expect(found('')).toEqual([1003, 1002, 1001])
  })

  test('part of a name, in any case', () => {
    expect(found('kIm sam')).toEqual([1002])
  })

  test('part of an email', () => {
    expect(found('example.org')).toEqual([1002])
  })

  test.each(['1001', '#1001', ' 1001 '])('the order number as "%s"', (text) => {
    expect(found(text)).toEqual([1001])
  })

  test('a status alone', () => {
    expect(found('', 'sent')).toEqual([1001])
  })

  test('text and status must both fit', () => {
    expect(found('sam', 'packed')).toEqual([1002])
    expect(found('alex', 'new')).toEqual([])
  })

  test('a status that is still being saved does not count yet', () => {
    const saving = [{ ...orders[0], status: 'packed', savedStatus: 'new' }]
    expect(searchOrders(saving, '', 'new')).toHaveLength(1)
    expect(searchOrders(saving, '', 'packed')).toHaveLength(0)
  })
})
