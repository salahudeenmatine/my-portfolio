import Image from 'next/image'
import Link from 'next/link'
import portrait from '@/content/profile/portrait.jpg'
import { Fragment, type CSSProperties } from 'react'
import { site } from '@/content/site'
import { isecom, bigBus } from '@/content/experience'
import { projects } from '@/content/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { CvAction } from '@/components/CvAction'
import { HeroTerminal } from '@/components/HeroTerminal'
import { Arrow, ArrowDown } from '@/components/Arrow'
import { CountUp } from '@/components/CountUp'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: 'Security analyst',
  address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: site.degree.institution },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'degree',
    name: `${site.degree.title}, ${site.degree.result}`,
  },
  knowsLanguage: ['en', 'ar', 'fr'],
  sameAs: [site.linkedin, site.github],
}

/** Each number links to where it is proven. */
const proof = [
  { value: '#1', label: 'Sentinel incident raised by my own KQL rule, then triaged', href: '/work/sentinel' },
  { value: '5/5', label: 'sensitive actions caught once the rule used a rolling window', href: '/work/sentinel#detection' },
  { value: '5', label: 'vulnerabilities reproduced in a Go, C, Rust and Python service', href: '/work/snapstore' },
  { value: '2024–26', label: 'client OSINT investigations at ISECOM', href: '/experience#isecom' },
]

const headline = ['I', 'investigate', 'security', 'activity', 'and', 'write', 'up', 'what', 'the']

const delay = (i: number) => ({ '--d': `${i * 60}ms` }) as CSSProperties
/** Sibling stagger for scroll reveals: 80ms apart, capped. */
const stagger = (i: number) => ({ '--d': `${Math.min(i, 5) * 80}ms` }) as CSSProperties

export default function Home() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => p.onHome && !p.featured)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section className="hero" aria-labelledby="intro-title">
        <div className="wrap">
          <div className="window window--hero">
            <div className="window-inner">
              <div className="window-bar" aria-hidden="true">
                <span className="dots">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="hero-body">
                <div className="hero-grid">
                  <div className="hero-copy">
                    <p className="hero-status intro-anim" style={delay(0)}>
                      <span className="status-dot" aria-hidden="true" />
                      {site.availability} · {site.location}
                    </p>
                    <h1 id="intro-title" className="hero-title">
                      {headline.map((w, i) => (
                        <Fragment key={i}>
                          <span className="word" style={delay(i + 1)}>
                            {w}
                          </span>{' '}
                        </Fragment>
                      ))}
                      <em className="word hero-serif" style={delay(headline.length + 2)}>
                        evidence
                      </em>{' '}
                      <span className="word" style={delay(headline.length + 3)}>
                        proves.
                      </span>
                    </h1>
                    <div className="hero-about intro-anim" style={delay(13)}>
                      <p className="hero-about-main">
                        {site.name}. Security analyst in London: SOC, detection and OSINT.
                      </p>
                      <p className="hero-about-sub">
                        {site.degree.result}, {site.degree.title}, 2026. Client OSINT investigations at ISECOM, 2024–26.
                      </p>
                      <div className="actions">
                        <Link className="button" href="/work/sentinel">
                          See the Sentinel investigation <Arrow />
                        </Link>
                        <CvAction className="button button--ghost" />
                      </div>
                    </div>
                  </div>
                  <figure className="hero-portrait">
                    <Image
                      src={portrait}
                      alt={`${site.name}, in a dark suit and tie`}
                      sizes="(min-width: 52rem) 20rem, 6rem"
                      quality={90}
                      placeholder="blur"
                      priority
                    />
                  </figure>
                </div>

                <a className="hero-down" href="#work" aria-label="Skip to selected work">
                  <ArrowDown />
                </a>
              </div>
            </div>
          </div>

          <ul className="proof" aria-label="Results at a glance">
            {proof.map((p, i) => (
              <li key={p.value} data-reveal style={stagger(i)}>
                <Link href={p.href} className="proof-item">
                  <span className="proof-value">
                    <CountUp value={p.value} />
                  </span>
                  <span className="proof-label">{p.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="home-head" data-reveal>
            <h2 id="work-title">
              Selected <em>work</em>
            </h2>
            <Link className="text-link" href="/work">
              All work <Arrow />
            </Link>
          </div>
          <div className="panels">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} extra={p.slug === 'sentinel' ? <HeroTerminal /> : undefined} />
            ))}
          </div>
          <div className="panels panels--grid">
            {others.map((p, i) => (
              <ProjectCard key={p.slug} project={p} compact style={stagger(i)} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="experience-title">
        <div className="wrap">
          <div className="home-head" data-reveal>
            <h2 id="experience-title">
              Where I’ve done this <em>for real</em>
            </h2>
            <Link className="text-link" href="/experience">
              Experience and education <Arrow />
            </Link>
          </div>

          <ol className="xp">
            <li className="xp-row xp-row--lead" data-reveal>
              <p className="xp-when">{isecom.dates}</p>
              <div className="xp-body">
                <h3 className="xp-role">{isecom.role}</h3>
                <p className="xp-org">
                  {isecom.organisation} · {isecom.place}
                </p>
                <p>{isecom.intro}</p>
                <div className="xp-cols">
                  <div>
                    <h4>Client investigations</h4>
                    <ul className="xp-points">
                      <li>OSINT on individuals, online personas, companies and organisations</li>
                      <li>Mapping links between domains, IPs and online identities</li>
                      <li>SpiderFoot, Shodan, WHOIS, DNS tools, LOLArchiver</li>
                      <li>Structured reports for senior analysts and non-technical clients</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Supervised web app testing</h4>
                    <ul className="xp-points">
                      <li>Manual testing with Burp Suite Proxy</li>
                      <li>Confirmed insecure cookie attributes, exposed directories and session-management weaknesses</li>
                    </ul>
                  </div>
                </div>
                <p className="small-print">{isecom.confidentiality}</p>
              </div>
            </li>

            <li className="xp-row" data-reveal style={stagger(1)}>
              <p className="xp-when">{site.degree.years}</p>
              <div className="xp-body">
                <h3 className="xp-role">{site.degree.title}</h3>
                <p className="xp-org">
                  {site.degree.result} · {site.degree.institution}
                </p>
              </div>
            </li>

            <li className="xp-row" data-reveal style={stagger(2)}>
              <p className="xp-when">{bigBus.dates}</p>
              <div className="xp-body">
                <h3 className="xp-role">{bigBus.role}</h3>
                <p className="xp-org">
                  {bigBus.organisation} · {bigBus.place}
                </p>
                <p>
                  50–100 customers a shift in English, French and Arabic. Fixed booking and ticketing problems on the
                  spot, escalated what I couldn’t solve and trained new starters on the system.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </>
  )
}
