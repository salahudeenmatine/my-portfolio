import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/content/projects'
import { workTypes } from '@/content/work-types'
import { Arrow } from './Arrow'

/** A project card. The heading link stretches over the whole card. */
export function ProjectCard({
  project,
  priority = false,
  wide = false,
  flip = false,
  style,
}: {
  project: Project
  priority?: boolean
  /** Lead card: screenshot beside the text on wide screens. */
  wide?: boolean
  /** Wide card with the screenshot on the right. */
  flip?: boolean
  style?: React.CSSProperties
}) {
  const href = project.caseStudy ? `/work/${project.slug}` : `/work#${project.slug}`
  return (
    <article className={['card', wide && 'card--wide', flip && 'card--flip'].filter(Boolean).join(' ')} data-reveal style={style}>
      {project.image && (
        <div className="card-media">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            sizes={wide ? '(min-width: 62rem) 40rem, 100vw' : '(min-width: 62rem) 24rem, 100vw'}
            priority={priority}
          />
        </div>
      )}
      <div className="card-body">
        <h3>
          <Link href={href}>{project.title}</Link>
        </h3>
        <p className="card-facts">
          <span className="worktype">{workTypes[project.type]}</span>
          <span className="card-date">{project.facts[0]}</span>
        </p>
        <p>{project.summary}</p>
        {project.limits?.[0] && (
          <p className="card-limit">
            <span className="card-limit-label">Limit</span> {project.limits[0]}
          </p>
        )}
        {project.tags && (
          <ul className="tag-list" aria-label="Skills">
            {project.tags.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        )}
        <span className="card-more" aria-hidden="true">
          {project.caseStudy ? 'Read the case study' : 'More detail'}
          <Arrow />
        </span>
      </div>
    </article>
  )
}
