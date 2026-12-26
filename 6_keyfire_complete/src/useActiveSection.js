import { useEffect, useState } from 'react'

/** The id of the section that is at the middle of the window. */
export function useActiveSection() {
  const [active, setActive] = useState('start')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting)
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('main > section').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return active
}
