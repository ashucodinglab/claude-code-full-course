import { useEffect, useRef } from 'react'
import { PRICE, formatPrice } from '../product.js'

export default function Start() {
  const words = useRef(null)

  // The words fade out while the page scrolls, so they never lie over the keys
  useEffect(() => {
    const fade = () => {
      const left = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.18))
      words.current.style.opacity = left
      words.current.style.visibility = left ? '' : 'hidden'
    }
    fade()
    window.addEventListener('scroll', fade, { passive: true })
    return () => window.removeEventListener('scroll', fade)
  }, [])

  return (
    <section
      id="start"
      className="flex min-h-svh flex-col justify-between gap-10 px-5 pt-[124px] pb-8 lg:px-10 lg:pt-[92px] lg:pb-[41px]"
    >
      <h1 className="hero -ml-[0.01em] font-title font-extrabold">KEYFIRE</h1>
      <div ref={words} className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-[390px] text-[20px] leading-[1.4] font-medium lg:text-[24px]">
          A heavy metal keyboard with light that runs under every key.
        </p>
        <div className="flex items-center justify-between gap-5">
          <span className="font-title text-[40px] leading-none font-extrabold">{formatPrice(PRICE)}</span>
          <a href="#order" className="btn text-[18px]">
            Order yours
          </a>
        </div>
      </div>
    </section>
  )
}
