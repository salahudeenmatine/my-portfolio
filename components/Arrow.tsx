/** Right arrow for links and buttons. Decorative: the link text carries the meaning. */
export function Arrow({ className = 'arrow' }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h9.5M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Up-right arrow for links that leave the site. Decorative. */
export function ArrowOut({ className = 'arrow arrow--out' }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 11l6-6M6 4.5h5.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Down arrow for the hero's scroll cue. Decorative. */
export function ArrowDown({ className = 'arrow arrow--down' }: { className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2.5v10M4 8.5l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
