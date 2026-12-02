import Link from 'next/link'
import { site } from '@/content/site'
import { NavLinks } from './NavLinks'
import { ArrowOut } from './Arrow'

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="wordmark">
          <span className="wordmark-name">{site.name}</span>
          <span className="wordmark-role">Cybersecurity graduate</span>
        </Link>
        <nav aria-label="Main" className="nav-pill">
          <NavLinks />
        </nav>
        <ul className="header-links">
          <li>
            <a href={site.linkedin}>
              LinkedIn <ArrowOut />
            </a>
          </li>
          <li>
            <a href={site.github}>
              GitHub <ArrowOut />
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
