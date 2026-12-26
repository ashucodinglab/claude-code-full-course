import { getSupabase } from './supabase.js'

/**
 * Sends a test order to the database function place_order.
 * No price and no total go along: the database works both out itself.
 *
 * requestId names this one order: sent again with the same id, it is not saved twice.
 * A thrown error has notSaved = true when nothing could be sent, or the database
 * answered and refused. Without that, the answer got lost and the order may have been saved.
 */
export async function placeOrder({ name, email, light, case: caseName, amount }, requestId) {
  let supabase
  try {
    supabase = getSupabase()
  } catch (error) {
    // The settings are missing or wrong, so nothing was sent.
    throw Object.assign(error, { notSaved: true })
  }

  const { data, error } = await supabase
    .rpc('place_order', {
      p_name: name,
      p_email: email,
      p_light: light,
      p_case: caseName,
      p_amount: amount,
      p_request_id: requestId,
    })
    .abortSignal(AbortSignal.timeout(15000))
    .single()

  // Only an answer from the database has an error code.
  if (error) throw Object.assign(error, { notSaved: Boolean(error.code) })
  return { number: data.order_number, total: data.total_cents / 100 }
}
