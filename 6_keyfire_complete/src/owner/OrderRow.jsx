import { formatPrice } from '../product.js'
import { COLUMNS } from './columns.js'
import StatusSelect from './StatusSelect.jsx'

const formatDate = (time) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

/** A value with its name in front. On a computer the heading line names it. */
function Value({ label, className = '', children }) {
  return (
    <p className={`flex justify-between gap-4 lg:block ${className}`}>
      <span className="shrink-0 text-white/75 lg:sr-only">{label} </span>
      <span className="min-w-0 text-right wrap-anywhere lg:text-left">{children}</span>
    </p>
  )
}

export default function OrderRow({ order, onStatus }) {
  return (
    <li
      className={`${COLUMNS} space-y-1.5 rounded-md border border-white/20 p-4 text-[15px] lg:space-y-0 lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-3`}
    >
      <Value label="Number" className="font-bold">#{order.id}</Value>
      <Value label="Date">{formatDate(order.created_at)}</Value>
      <Value label="Name">{order.customer_name}</Value>
      <Value label="Email">{order.email}</Value>
      <Value label="Light and case">
        {order.light}, {order.case_color}
      </Value>
      <Value label="Amount">{order.amount}</Value>
      <Value label="Total" className="font-bold">{formatPrice(order.total_cents / 100)}</Value>
      <StatusSelect order={order} onStatus={onStatus} />
    </li>
  )
}
