/**
 * The orders that have the typed text in the name, the email or the number,
 * and the chosen status. 'all' means every status.
 */
export function searchOrders(orders, text, status) {
  const wanted = text.trim().toLowerCase()
  // The list shows numbers as #1001, so that finds the order too.
  const number = wanted.replace(/^#/, '')

  return orders.filter((order) => {
    // While a new status is being saved, the saved one still counts.
    if (status !== 'all' && (order.savedStatus ?? order.status) !== status) return false
    return (
      order.customer_name.toLowerCase().includes(wanted) ||
      order.email.toLowerCase().includes(wanted) ||
      String(order.id).includes(number)
    )
  })
}
