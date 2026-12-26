import { formatPrice } from '../product.js'

/** The three numbers at the top. */
export default function Summary({ orders }) {
  const count = (status) => orders.filter((o) => (o.savedStatus ?? o.status) === status).length
  const cents = orders.reduce((sum, o) => sum + o.total_cents, 0)
  const numbers = [
    ['New orders', count('new')],
    ['Sent orders', count('sent')],
    ['All orders together', formatPrice(cents / 100)],
  ]

  return (
    <dl className="mt-8 grid gap-3 sm:grid-cols-3">
      {numbers.map(([label, value]) => (
        <div key={label} className="rounded-md border border-white/20 px-4 py-3">
          <dt className="text-[15px] text-white/75">{label}</dt>
          <dd className="mt-1 font-title text-[50px] leading-none font-extrabold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
