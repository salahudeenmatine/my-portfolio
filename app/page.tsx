import Link from 'next/link'
import type { CSSProperties } from 'react'
import { site } from '@/content/site'
import { isecom, bigBus, toolsUsed } from '@/content/experience'
import { projects } from '@/content/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { CvAction } from '@/components/CvAction'
import { Inline } from '@/components/Inline'
import { HeroTerminal } from '@/components/HeroTerminal'
import { Arrow } from '@/components/Arrow'
import { CountUp } from '@/components/CountUp'
import { Ticker } from '@/components/Ticker'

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
  { value: '5/5', label: 'sensitive actions caught once I rebuilt the rule as a rolling window', href: '/work/sentinel#detection' },
  { value: '5', label: 'vulnerabilities reproduced in a Go, C, Rust and Python service', href: '/work/snapstore' },
  { value: '2024–26', label: 'client OSINT investigations at ISECOM', href: '/experience#isecom' },
]

const tools = [
  'Microsoft Sentinel',
  'KQL',
  'Log Analytics',
  'Entra ID',
  'Burp Suite',
  'SpiderFoot',
  'Shodan',
  'WHOIS and DNS',
  'Python',
  'Code review',
  'Prompt injection',
  'Nmap',
]

const delay = (i: number) => ({ '--d': `${i * 90}ms` }) as CSSProperties
/** Sibling stagger for scroll reveals: 70ms apart, capped. */
const stagger = (i: number) => ({ '--d': `${Math.min(i, 5) * 70}ms` }) as CSSProperties

export default function Home() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => p.onHome && !p.featured)
  const nameWords = site.name.split(' ')

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section className="hero" aria-labelledby="intro-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="pill intro-anim" style={delay(0)}>
              <span className="status-dot" aria-hidden="true" />
              {site.availability} · {site.location}
            </p>
            <h1 id="intro-title">
              {nameWords.map((w, i) => (
                <span key={w} className="word" style={delay(i + 1)}>
                  {w}{' '}
                </span>
              ))}
            </h1>
            <p className="role-tag intro-anim" style={delay(3)}>
              {site.role}
            </p>
            <p className="lede intro-anim" style={delay(3)}>
              {site.intro}
            </p>
            <div className="actions intro-anim" style={delay(4)}>
              <Link className="button" href="/work/sentinel">
                See the Sentinel investigation <Arrow />
              </Link>
              <CvAction className="button button--ghost" />
            </div>
            <p className="hero-credential intro-anim" style={delay(5)}>
              {site.degree.result}, {site.degree.title} · {site.degree.institution}, 2026
            </p>
          </div>
          <div className="hero-term intro-anim" style={delay(2)}>
            <HeroTerminal />
          </div>
        </div>
      </section>

      <Ticker items={tools} />

      <section className="ledger-band" aria-labelledby="ledger-title">
        <div className="wrap">
          <h2 id="ledger-title" className="sr-only">
            Results at a glance
          </h2>
          <ul className="ledger">
            {proof.map((p, i) => (
              <li key={p.value} data-reveal style={stagger(i)}>
                <Link href={p.href} className="ledger-row">
                  <span className="ledger-value">
                    <CountUp value={p.value} />
                  </span>
                  <span className="ledger-label">{p.label}</span>
                  <Arrow className="arrow ledger-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <h2 id="work-title">Investigations and assessments</h2>
              <p>Each one is published with its evidence, and with the limits of what it shows.</p>
            </div>
            <Link className="text-link" href="/work">
              All work <Arrow />
            </Link>
          </div>
          <div className="bento">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} priority={i === 0} wide flip={i % 2 === 1} />
            ))}
            {others.map((p, i) => (
              <ProjectCard key={p.slug} project={p} style={stagger(i)} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="experience-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <h2 id="experience-title">Where I’ve done this for real</h2>
            </div>
            <Link className="text-link" href="/experience">
              Experience and education <Arrow />
            </Link>
          </div>

          <ol className="timeline" data-reveal>
            <li className="timeline-item" data-reveal style={stagger(1)}>
              <article className="exp-card exp-card--main" aria-labelledby="isecom-title">
                <div className="exp-top">
                  <div>
                    <h3 id="isecom-title" className="exp-role">
                      {isecom.role}
                    </h3>
                    <p className="exp-org">
                      {isecom.organisation} · {isecom.place}
                    </p>
                  </div>
                  <p className="exp-dates">{isecom.dates}</p>
                </div>
                <p>{isecom.intro}</p>
                <div className="exp-cols">
                  <div>
                    <h4>Client investigations</h4>
                    <ul className="check-list">
                      <li>OSINT on individuals, online personas, companies and organisations</li>
                      <li>Mapping links between domains, IPs and online identities</li>
                      <li>SpiderFoot, Shodan, WHOIS, DNS tools, LOLArchiver</li>
                      <li>Structured reports for senior analysts and non-technical clients</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Supervised web app testing</h4>
                    <ul className="check-list">
                      <li>Manual testing with Burp Suite Proxy</li>
                      <li>Confirmed insecure cookie attributes, exposed directories and session-management weaknesses</li>
                    </ul>
                  </div>
                </div>
                <p className="small-print">{isecom.confidentiality}</p>
              </article>
            </li>

            <li className="timeline-item" data-reveal style={stagger(2)}>
              <article className="exp-card" aria-labelledby="degree-title">
                <div className="exp-top">
                  <div>
                    <h3 id="degree-title" className="exp-role">
                      {site.degree.title}
                    </h3>
                    <p className="exp-org">
                      {site.degree.result} · {site.degree.institution}
                    </p>
                  </div>
                  <p className="exp-dates">{site.degree.years}</p>
                </div>
              </article>
            </li>

            <li className="timeline-item" data-reveal style={stagger(3)}>
              <article className="exp-card" aria-labelledby="bigbus-title">
                <div className="exp-top">
                  <div>
                    <h3 id="bigbus-title" className="exp-role">
                      {bigBus.role}
                    </h3>
                    <p className="exp-org">
                      {bigBus.organisation} · {bigBus.place}
                    </p>
                  </div>
                  <p className="exp-dates">{bigBus.dates}</p>
                </div>
                <p>
                  50–100 customers a shift in English, French and Arabic. Fixed booking and ticketing problems on the
                  spot, escalated what I couldn’t solve and trained new starters on the system.
                </p>
              </article>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="tools-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <h2 id="tools-title">Tools, and where I actually used them</h2>
            </div>
          </div>
          <dl className="toolkit">
            {toolsUsed.map((t, i) => (
              <div key={t.tools} data-reveal style={stagger(i)}>
                <dt>{t.tools}</dt>
                <dd>
                  <Inline text={t.where} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
