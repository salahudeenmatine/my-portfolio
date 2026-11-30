'use client'

import { useState } from 'react'

/** Scrolling strip of tools. Pauses on hover and has its own pause button. */
export function Ticker({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false)
  return (
    <div className={paused ? 'ticker is-paused' : 'ticker'}>
      <p className="sr-only">Tools: {items.join(', ')}.</p>
      <div className="ticker-mask" aria-hidden="true">
        <div className="ticker-track">
          {[...items, ...items].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="ticker-toggle"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Play the tools strip' : 'Pause the tools strip'}
      >
        {paused ? (
          <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 3.5v9l7-4.5z" fill="currentColor" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 3.5v9M11 3.5v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>
    </div>
  )
}
