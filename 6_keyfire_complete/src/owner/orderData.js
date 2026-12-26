import { getSupabase } from '../supabase.js'

export const STATUSES = ['new', 'packed', 'sent']

const COLUMNS = 'id, created_at, customer_name, email, light, case_color, amount, total_cents, status'

/**
 * All orders, the newest first. Supabase hands out a limited number of rows
 * at a time, so ask until none are left: the numbers at the top need them all.
 */
export async function loadOrders() {
  const byId = new Map()
  let from = 0
  for (;;) {
    const { data, error } = await getSupabase()
      .from('orders')
      .select(COLUMNS)
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .range(from, from + 999)
    if (error) throw error
    if (data.length === 0) return [...byId.values()]
    // By id: an order placed in between moves the rows along by one.
    for (const order of data) byId.set(order.id, order)
    from += data.length
  }
}

export async function saveStatus(id, status) {
  // single() makes it an error if no row was changed.
  const { error } = await getSupabase()
    .from('orders')
    .update({ status })
    .eq('id', id)
    .select('id')
    .abortSignal(AbortSignal.timeout(15000))
    .single()
  if (error) throw error
}
