import { STATUSES } from './orderData.js'

export default function StatusSelect({ order, onStatus }) {
  const saving = order.savedStatus !== undefined

  return (
    <div className="pt-1.5 lg:pt-0">
      <select
        aria-label={`Status of order ${order.id}`}
        value={order.status}
        disabled={saving}
        onChange={(event) => onStatus(order, event.target.value)}
        className="h-[46px] w-full cursor-pointer rounded-md border border-white/40 bg-ash px-3 text-base disabled:cursor-default disabled:opacity-35"
      >
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      {order.saveFailed && (
        <p role="alert" className="mt-1.5 text-sm text-[#FF9A80]">
          Could not save. Please try again.
        </p>
      )}
    </div>
  )
}
