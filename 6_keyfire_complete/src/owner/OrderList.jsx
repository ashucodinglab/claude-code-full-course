import { COLUMNS } from './columns.js'
import OrderRow from './OrderRow.jsx'

const HEADINGS = ['Number', 'Date', 'Name', 'Email', 'Light and case', 'Amount', 'Total', 'Status']

/** A table-like list on a computer, small cards below 1024 px. */
export default function OrderList({ orders, onStatus }) {
  return (
    <div className="mt-8">
      <div aria-hidden="true" className={`${COLUMNS} hidden border-b border-white/20 pb-2 text-[15px] text-white/75`}>
        {HEADINGS.map((heading) => (
          <span key={heading}>{heading}</span>
        ))}
      </div>
      <ul aria-label="Orders, newest first" className="space-y-3 lg:space-y-0">
        {orders.map((order) => (
          <OrderRow key={order.id} order={order} onStatus={onStatus} />
        ))}
      </ul>
    </div>
  )
}
