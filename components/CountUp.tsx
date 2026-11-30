'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Counts the leading number in `value` up from zero when it scrolls into view,
 * keeping any text around it ("5/5", "#1"). Server render and reduced motion
 * show the final value.
 */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/)
  const target = m ? Number(m[2]) : 0
  const animatable = !!m && target > 1 && target < 1000
  const [n, setN] = useState<number | null>(null)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!animatable || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const dur = 900
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur)
        setN(Math.round(target * (1 - Math.pow(1 - p, 4))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      setN(0)
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [animatable, target])

  if (!m) return <>{value}</>
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">
        {m[1]}
        {n ?? m[2]}
        {m[3]}
      </span>
    </span>
  )
}
