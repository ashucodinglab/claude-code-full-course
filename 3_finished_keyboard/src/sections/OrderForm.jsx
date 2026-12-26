import { useState } from 'react'
import { saveOrder } from '../orders.js'
import { PRICE, formatPrice } from '../product.js'

function Field({ label, error, ...input }) {
  return (
    <div className="mt-[18px]">
      <label htmlFor={input.name} className="block leading-5 font-semibold">
        {label}
      </label>
      <input
        id={input.name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${input.name}-error` : undefined}
        className="mt-2 h-[50px] w-full rounded-md border border-white/40 bg-black/40 px-4 text-base outline-offset-0 aria-invalid:border-[#FF7A59]"
        {...input}
      />
      {error && (
        <p id={`${input.name}-error`} className="mt-1.5 text-sm text-[#FF9A80]">
          {error}
        </p>
      )}
    </div>
  )
}

const stepButton =
  'size-[46px] cursor-pointer rounded-md border border-white/50 text-xl font-semibold hover:bg-white/10 disabled:cursor-default disabled:opacity-35'

export default function OrderForm({ light, metal, onPlaced }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [amount, setAmount] = useState(1)
  const [errors, setErrors] = useState({})
  const total = PRICE * amount

  function submit(event) {
    event.preventDefault()
    const found = {}
    if (!name.trim()) found.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) found.email = 'Please enter a full email address.'
    setErrors(found)
    const firstWrong = Object.keys(found)[0]
    if (firstWrong) {
      event.currentTarget.elements[firstWrong].focus()
      return
    }

    const order = {
      name: name.trim(),
      email: email.trim(),
      light: light.name,
      case: metal.name,
      amount,
      total,
      placedAt: new Date().toISOString(),
    }
    try {
      saveOrder(order)
      onPlaced(order)
    } catch {
      setErrors({ save: 'This browser does not allow saving, so the test order was not placed.' })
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

      <Field label="Name" name="name" type="text" autoComplete="name" value={name} error={errors.name} onChange={(e) => setName(e.target.value)} />
      <Field label="Email" name="email" type="email" autoComplete="email" value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} />

      <div className="mt-6 flex items-center" role="group" aria-label="Amount">
        <button type="button" className={stepButton} aria-label="One less" disabled={amount === 1} onClick={() => setAmount((n) => Math.max(1, n - 1))}>
          −
        </button>
        <output aria-label="Amount" className="w-14 text-center text-lg font-bold">
          {amount}
        </output>
        <button type="button" className={stepButton} aria-label="One more" disabled={amount === 9} onClick={() => setAmount((n) => Math.min(9, n + 1))}>
          +
        </button>
        <output aria-label="Total" className="ml-auto font-title text-[50px] leading-none font-extrabold">
          {formatPrice(total)}
        </output>
      </div>

      <button type="submit" className="btn mt-6 w-full text-[18px]">
        Place test order
      </button>
      {errors.save && <p role="alert" className="mt-3 text-sm text-[#FF9A80]">{errors.save}</p>}
      <p className="mt-3.5 text-[15px] text-white/75">Demo shop: no payment, and the order stays in this browser.</p>
    </form>
  )
}
