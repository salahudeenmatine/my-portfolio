'use client'

import { useEffect, useRef, useState } from 'react'

type Line = { text: string; kind: 'cmd' | 'out' | 'hit' | 'alert' | 'dim' }

/** Query and rows from the Sentinel lab (screenshot 03), trimmed to two columns. Simulated Okta data. */
const SCRIPT: Line[] = [
  { kind: 'cmd', text: 'OktaV2_CL' },
  { kind: 'cmd', text: '| where ActorUsername == "mirage@pkwork.onmicrosoft.com"' },
  { kind: 'cmd', text: '| project OriginalEventTime, EventOriginalType' },
  { kind: 'cmd', text: '| sort by OriginalEventTime asc' },
  { kind: 'dim', text: '6 rows · 198.51.100.42' },
  { kind: 'out', text: '10:43:55  user.session.start' },
  { kind: 'hit', text: '10:44:55  user.account.privilege.grant' },
  { kind: 'hit', text: '10:45:55  system.api_token.create' },
  { kind: 'hit', text: '10:46:55  user.mfa.factor.deactivate' },
  { kind: 'hit', text: '10:47:25  user.mfa.factor.reset_all' },
  { kind: 'hit', text: '10:47:55  user.mfa.factor.update' },
  { kind: 'dim', text: 'Separate scheduled analytics rule raised:' },
  { kind: 'alert', text: 'ALERT  Incident #1 · High · 5 actions / 5 types in 3m' },
]

const TYPE_MS = 16
/** Characters typed per tick, so long lines don't drag. */
const CHARS = 2
const ROW_MS = 200

/** Where the replay should be `t` ms after it starts. */
function at(t: number): { n: number; chars: number } {
  let clock = 0
  for (let n = 0; n < SCRIPT.length; n++) {
    const line = SCRIPT[n]
    if (line.kind === 'cmd') {
      const typing = Math.ceil(line.text.length / CHARS) * TYPE_MS
      if (t < clock + typing) {
        const chars = Math.max(0, Math.floor((t - clock) / TYPE_MS) * CHARS)
        return { n, chars: Math.min(chars, line.text.length) }
      }
      clock += typing + 180
    } else {
      if (t < clock) return { n, chars: 0 }
      clock += ROW_MS
    }
    if (t < clock) return { n: n + 1, chars: 0 }
  }
  return { n: SCRIPT.length, chars: 0 }
}

export function HeroTerminal() {
  const [shown, setShown] = useState<{ n: number; chars: number }>({ n: 0, chars: 0 })
  const [done, setDone] = useState(false)
  const [run, setRun] = useState(0)
  const [inView, setInView] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const root = useRef<HTMLElement>(null)

  // Start the replay the first time the terminal is scrolled into view.
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      timer.current = setTimeout(() => {
        setShown({ n: SCRIPT.length, chars: 0 })
        setDone(true)
      }, 0)
      return () => {
        if (timer.current) clearTimeout(timer.current)
      }
    }
    // Progress is computed from elapsed time, so throttled timers jump ahead
    // instead of slowing the replay down.
    const start = performance.now() + (run === 0 ? 500 : 150)
    const tick = () => {
      const state = at(performance.now() - start)
      setShown(state)
      if (state.n >= SCRIPT.length) {
        setDone(true)
        return
      }
      timer.current = setTimeout(tick, 30)
    }
    timer.current = setTimeout(tick, 30)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [run, inView])

  return (
    <figure ref={root} className="term" aria-label="Animated replay of a KQL investigation query from my Sentinel lab, followed by Incident 1 at High severity, raised by a separate scheduled rule.">
      <div className="term-bar">
        <span className="term-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="term-title" aria-hidden="true">sentinel · log analytics</span>
        <button
          type="button"
          className="term-replay"
          onClick={() => {
            setDone(false)
            setShown({ n: 0, chars: 0 })
            setRun((r) => r + 1)
          }}
          disabled={!done}
          aria-label="Replay the query animation"
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v3h-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Replay
        </button>
      </div>
      <pre className="term-body" aria-hidden="true">
        {SCRIPT.map((line, i) => {
          if (i > shown.n) return null
          const typing = i === shown.n
          if (typing && line.kind !== 'cmd') return null
          const text = typing ? line.text.slice(0, shown.chars) : line.text
          return (
            <span key={i} className={`term-line term-line--${line.kind}`}>
              {line.kind === 'cmd' && <span className="term-prompt">{i === 0 ? '›' : ' '}</span>}
              {text}
              {typing && <span className="term-caret" />}
              {'\n'}
            </span>
          )
        })}
        {done && <span className="term-caret term-caret--idle" />}
      </pre>
      <figcaption className="term-cap">Based on a query from my Sentinel lab. Simulated Okta data, not a live attack.</figcaption>
    </figure>
  )
}
