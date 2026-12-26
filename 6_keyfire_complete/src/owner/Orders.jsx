import { useEffect, useState } from 'react'
import { loadOrders, saveStatus } from './orderData.js'
import Summary from './Summary.jsx'
import OrderList from './OrderList.jsx'
import SearchBar from './SearchBar.jsx'
import { searchOrders } from './searchOrders.js'

export default function Orders() {
  const [orders, setOrders] = useState(null) // null: still loading
  const [failed, setFailed] = useState(false)
  const [text, setText] = useState('')
  const [status, setStatusFilter] = useState('all')

  useEffect(() => {
    loadOrders().then(setOrders, (error) => {
      console.error('The orders could not be loaded.', error)
      setFailed(true)
    })
  }, [])

  const change = (id, values) => setOrders((all) => all.map((o) => (o.id === id ? { ...o, ...values } : o)))

  /**
   * Shows the new status at once, and the old one again if saving fails.
   * Saving and failed are kept on the order: a search can take its row away.
   */
  async function changeStatus(order, status) {
    change(order.id, { status, savedStatus: order.status, saveFailed: false })
    try {
      await saveStatus(order.id, status)
      change(order.id, { savedStatus: undefined })
    } catch (error) {
      console.error('The status could not be saved.', error)
      change(order.id, { status: order.status, savedStatus: undefined, saveFailed: true })
    }
  }

  if (failed)
    return (
      <p role="alert" className="mt-6 text-[18px]">
        Could not load the orders. Please reload the page.
      </p>
    )
  if (!orders) return <p className="mt-6 text-white/80">Loading orders…</p>

  const found = searchOrders(orders, text, status)
  // Failed saves whose row the search has taken away.
  const unseen = orders.filter((o) => o.saveFailed && !found.includes(o))

  return (
    <>
      <Summary orders={orders} />
      {orders.length === 0 ? (
        <p className="mt-8 text-[18px] text-white/80">There are no orders yet.</p>
      ) : (
        <>
          <SearchBar text={text} onText={setText} status={status} onStatus={setStatusFilter} />
          {unseen.length > 0 && (
            <p role="alert" className="mt-4 text-sm text-[#FF9A80]">
              Could not save the status of order {unseen.map((o) => `#${o.id}`).join(', ')}. Please try again.
            </p>
          )}
          {found.length === 0 ? (
            <p role="status" className="mt-8 text-[18px] text-white/80">
              No orders found.
            </p>
          ) : (
            <OrderList orders={found} onStatus={changeStatus} />
          )}
        </>
      )}
    </>
  )
}
