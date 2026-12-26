import { useRef, useState } from 'react'
import { AMOUNT_MAX, AMOUNT_MIN, checkOrder } from '../checkOrder.js'
import Field from '../Field.jsx'
import { placeOrder } from '../orders.js'
import { orderTotal } from '../orderTotal.js'
import { formatPrice } from '../product.js'

const stepButton =
  'size-[46px] cursor-pointer rounded-md border border-white/50 text-xl font-semibold hover:bg-white/10 disabled:cursor-default disabled:opacity-35'

export default function OrderForm({ light, metal, onPlaced }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [amount, setAmount] = useState(1)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  // Locks at once. The button is only off after the next render.
  const busy = useRef(false)
  // One id for each different order, so that sending it again cannot save it twice.
  const requestIds = useRef(new Map())
  const total = orderTotal(amount)

  async function submit(event) {
    event.preventDefault()
    if (busy.current) return
    const found = checkOrder({ name, email, amount })
    setErrors(found)
    const firstWrong = Object.keys(found)[0]
    if (firstWrong) {
      // The amount has no input to focus, only its two buttons.
      event.currentTarget.elements[firstWrong]?.focus()
      return
    }

    const order = {
      name: name.trim(),
      email: email.trim(),
      light: light.name,
      case: metal.name,
      amount,
    }
    const key = JSON.stringify(order)
    // No randomUUID on plain http, except on this computer.
    const requestId = requestIds.current.get(key) ?? crypto.randomUUID?.()
    requestIds.current.set(key, requestId)
    busy.current = true
    setSending(true)
    try {
      const saved = await placeOrder(order, requestId)
      onPlaced({ ...order, ...saved })
    } catch (error) {
      console.error('The order could not be placed.', error)
      const again = requestId ? ' You can send it again: unchanged, it is not saved twice.' : ''
      setErrors({
        send: error.notSaved
          ? 'Sorry, your order did not go through. Please try again in a moment.'
          : `We could not confirm your test order. It may have been saved.${again}`,
      })
      busy.current = false
      setSending(false)
    }
  }

  return (
    <form noValidate onSubmit={submit}>
      <p className="mt-5 text-[18px] text-white/80 lg:mt-6">
        {light.name} light, {metal.name} case.{' '}
        <a href="#lights" className="font-semibold text-white underline underline-offset-2">
          Change
        </a>
      </p>

      <Field
        label="Name"
        name="name"
        type="text"
        autoComplete="name"
        value={name}
        error={errors.name}
        onChange={(e) => setName(e.target.value)}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        error={errors.email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <div className="mt-6 flex items-center" role="group" aria-label="Amount">
        <button
          type="button"
          className={stepButton}
          aria-label="One less"
          disabled={amount === AMOUNT_MIN}
          onClick={() => setAmount((n) => Math.max(AMOUNT_MIN, n - 1))}
        >
          −
        </button>
        <output aria-label="Amount" className="w-14 text-center text-lg font-bold">
          {amount}
        </output>
        <button
          type="button"
          className={stepButton}
          aria-label="One more"
          disabled={amount === AMOUNT_MAX}
          onClick={() => setAmount((n) => Math.min(AMOUNT_MAX, n + 1))}
        >
          +
        </button>
        <output aria-label="Total" className="ml-auto font-title text-[50px] leading-none font-extrabold">
          {formatPrice(total)}
        </output>
      </div>
      {errors.amount && (
        <p role="alert" className="mt-1.5 text-sm text-[#FF9A80]">
          {errors.amount}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="btn mt-6 w-full text-[18px] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white"
      >
        {sending ? 'Sending…' : 'Place test order'}
      </button>
      {errors.send && (
        <p role="alert" className="mt-3 text-sm text-[#FF9A80]">
          {errors.send}
        </p>
      )}
      <p className="mt-3.5 text-[15px] text-white/75">
        Demo shop: no payment. Your name, email and order are saved in our database.
      </p>
    </form>
  )
}
