import Link from 'next/link'
import { site } from '@/content/site'
import { CvAction } from './CvAction'
import { Arrow, ArrowOut } from './Arrow'

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-cta">
            <h2 id="contact-title" className="footer-title">
              Get in <em>touch.</em>
            </h2>
            <p>{site.contactNote}</p>
            <a className="button" href={`mailto:${site.email}`}>
              {site.email} <Arrow />
            </a>
          </div>
          <div className="footer-cols">
            <div>
              <h3 className="overline">Pages</h3>
              <ul>
                <li>
                  <Link href="/work">Work</Link>
                </li>
                <li>
                  <Link href="/experience">Experience</Link>
                </li>
                <li>
                  <Link href="/cv">CV</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="overline">Elsewhere</h3>
              <ul>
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
                <li>
                  <CvAction className="" />
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="colophon">
          © {new Date().getFullYear()} {site.name} · {site.location} · {site.availability}
        </p>
      </div>
    </footer>
  )
}
