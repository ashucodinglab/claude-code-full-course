const KEY = 'keyfire-test-orders'

/** Keeps a test order in this browser only. Nothing is sent anywhere. */
export function saveOrder(order) {
  let orders
  try {
    orders = JSON.parse(localStorage.getItem(KEY))
  } catch {
    orders = null
  }
  localStorage.setItem(KEY, JSON.stringify([...(Array.isArray(orders) ? orders : []), order]))
}
