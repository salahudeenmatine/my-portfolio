import Link from 'next/link'
import { site } from '@/content/site'
import { isecom, bigBus, toolsUsed } from '@/content/experience'
import { projects } from '@/content/projects'
import { ProjectCard } from '@/components/ProjectCard'
import { CvAction } from '@/components/CvAction'
import { Inline } from '@/components/Inline'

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

export default function Home() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => p.onHome && !p.featured)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section className="hero" aria-labelledby="intro-title">
        <div className="wrap hero-grid">
          <div>
            <ul className="eyebrow" aria-label="Focus">
              {site.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h1 id="intro-title">{site.name}</h1>
            <p className="lede">{site.intro}</p>
            <div className="actions">
              <Link className="button" href="/work/sentinel">
                See the Sentinel investigation
              </Link>
              <CvAction className="button button--ghost" />
            </div>
            <p className="hero-credential">
              {site.degree.result}, {site.degree.title} · {site.degree.institution}, 2026
            </p>
          </div>

          <aside className="status-panel" aria-label="Availability">
            <div className="status-panel-head">
              <span className="status-dot" aria-hidden="true" />
              {site.availability}
            </div>
            <dl>
              <div>
                <dt>Looking for</dt>
                <dd>SOC analyst and junior security roles</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{site.location}</dd>
              </div>
              <div>
                <dt>Right to work</dt>
                <dd>UK citizen, no sponsorship needed</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>English, Arabic, French</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section aria-label="Results at a glance">
        <div className="wrap">
          <div className="proof">
            {proof.map((p) => (
              <div key={p.value} className="stat">
                <div className="stat-value">{p.value}</div>
                <p className="stat-label">
                  <Link href={p.href}>{p.label}</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="section-kicker">Selected work</p>
              <h2 id="work-title">Investigations and assessments</h2>
              <p>Each one is published with its evidence, and with the limits of what it shows.</p>
            </div>
            <Link className="text-link" href="/work">
              All work →
            </Link>
          </div>
          <div className="card-grid">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} priority={i === 0} />
            ))}
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="experience-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="section-kicker">Experience</p>
              <h2 id="experience-title">Where I’ve done this for real</h2>
            </div>
            <Link className="text-link" href="/experience">
              Experience and education →
            </Link>
          </div>
          <div className="exp">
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

            <article className="exp-card" aria-labelledby="bigbus-title">
              <div>
                <h3 id="bigbus-title" className="exp-role">
                  {bigBus.role}
                </h3>
                <p className="exp-org">
                  {bigBus.organisation} · {bigBus.place}
                </p>
                <p className="exp-dates">{bigBus.dates}</p>
              </div>
              <p>
                50–100 customers a shift in English, French and Arabic. Fixed booking and ticketing problems on the spot,
                escalated what I couldn’t solve and trained new starters on the system.
              </p>
              <div className="exp-divided">
                <h3 className="exp-role">{site.degree.title}</h3>
                <p className="exp-org">
                  {site.degree.result} · {site.degree.institution}
                </p>
                <p className="exp-dates">{site.degree.years}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="tools-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="section-kicker">Toolkit</p>
              <h2 id="tools-title">Tools, and where I actually used them</h2>
            </div>
          </div>
          <dl className="toolkit">
            {toolsUsed.map((t) => (
              <div key={t.tools}>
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
