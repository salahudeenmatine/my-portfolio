'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Page-wide motion driver.
 * - Adds `is-visible` to `[data-reveal]` elements as they enter the viewport.
 *   Content is visible by default; the hidden start state only applies once
 *   `html.motion` is set here, so nothing disappears without JavaScript, and
 *   it is never set under prefers-reduced-motion.
 * - Sets --mx/--my on project panels for the pointer glow (fine pointers only).
 */
export function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('motion')

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => io.observe(el))

    let onMove: ((e: PointerEvent) => void) | undefined
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      onMove = (e: PointerEvent) => {
        const card = (e.target as Element | null)?.closest?.('.panel')?.querySelector<HTMLElement>('.panel-inner')
        if (!card) return
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      window.addEventListener('pointermove', onMove, { passive: true })
    }

    return () => {
      io.disconnect()
      if (onMove) window.removeEventListener('pointermove', onMove)
    }
  }, [pathname])

  return null
}
