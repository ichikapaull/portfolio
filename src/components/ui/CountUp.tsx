'use client'

import { useEffect, useRef, useState } from 'react'

export function CountUp({ value }: { value: number }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(() => setDisplay(value))
      return
    }
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      const start = performance.now()
      function tick(now: number) {
        const progress = Math.min(1, (now - start) / 700)
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: .5 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [value])

  return <span ref={ref}>{display}</span>
}
