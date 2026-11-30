import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/content/projects'
import { workTypes } from '@/content/work-types'

/** A project card. The heading link stretches over the whole card. */
export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const href = project.caseStudy ? `/work/${project.slug}` : `/work#${project.slug}`
  return (
    <article className="card">
      {project.image && (
        <div className="card-media">
          <Image src={project.image.src} alt={project.image.alt} sizes="(min-width: 52rem) 36rem, 100vw" priority={priority} />
        </div>
      )}
      <div className="card-body">
        <div className="card-meta">
          <span className="worktype">{workTypes[project.type]}</span>
          <span>{project.facts[0]}</span>
        </div>
        <h3>
          <Link href={href}>{project.title}</Link>
        </h3>
        <p>{project.summary}</p>
        {project.limits?.[0] && <p className="card-limit">{project.limits[0]}</p>}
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
          {project.caseStudy ? 'Read the case study →' : 'More detail →'}
        </span>
      </div>
    </article>
  )
}
