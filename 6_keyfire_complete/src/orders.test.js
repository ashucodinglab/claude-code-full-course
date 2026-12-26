import { afterEach, expect, test, vi } from 'vitest'
import { placeOrder } from './orders.js'

afterEach(() => vi.unstubAllEnvs())

test('without settings, the order counts as not saved', async () => {
  vi.stubEnv('VITE_SUPABASE_URL', '')
  const order = { name: 'Test', email: 'test@example.com', light: 'x', case: 'y', amount: 1 }
  await expect(placeOrder(order, 'id')).rejects.toMatchObject({ notSaved: true })
})
