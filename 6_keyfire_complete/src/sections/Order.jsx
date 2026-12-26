import { useState } from 'react'
import OrderForm from './OrderForm.jsx'
import { formatPrice } from '../product.js'

// The answer is shorter than the form, so it could end up above the window.
const bringIntoView = (element) => element?.scrollIntoView({ block: 'nearest' })

export default function Order({ light, metal }) {
  const [placed, setPlaced] = useState(null)

  return (
    <section id="order" className="min-h-svh pt-[260px] lg:pt-[134px]">
      {/* On a phone the block has a solid background and slides over the keyboard. */}
      <div data-solid className="bg-ash px-5 pt-2 pb-10 lg:ml-[63.2%] lg:w-[30%] lg:bg-transparent lg:p-0 lg:pb-10">
        <h2 className="title lg:max-w-[3em]">Order yours</h2>
        {placed ? (
          <div ref={bringIntoView} className="mt-6 scroll-mt-[124px]" role="status">
            <p className="text-[18px] font-semibold">Test order {placed.number} saved.</p>
            <p className="mt-2 text-white/75">
              {placed.amount} × Keyfire, {placed.light} light, {placed.case} case. Total {formatPrice(placed.total)}.
            </p>
            <p className="mt-2 text-white/75">
              Nothing was paid. Your name, email and order are saved in our database.
            </p>
            <button type="button" className="btn mt-6 w-full text-[18px]" onClick={() => setPlaced(null)}>
              New test order
            </button>
          </div>
        ) : (
          <OrderForm light={light} metal={metal} onPlaced={setPlaced} />
        )}
      </div>
    </section>
  )
}
