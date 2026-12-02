import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '@/content/projects'
import { workTypes } from '@/content/work-types'
import { Arrow, ArrowOut } from './Arrow'

/**
 * A project panel. Featured projects show their screenshot in a window frame
 * lit from below; the rest are compact. The title link stretches over the panel.
 */
export function ProjectCard({
  project,
  priority = false,
  compact = false,
  extra,
  style,
}: {
  project: Project
  priority?: boolean
  /** Text-only panel for the smaller grid. */
  compact?: boolean
  /** Shown beside the screenshot on wide screens (the Sentinel query replay). */
  extra?: ReactNode
  style?: CSSProperties
}) {
  const href = project.caseStudy ? `/work/${project.slug}` : `/work#${project.slug}`
  const shot = !compact && project.image
  const panelStyle = { ...style, ...(project.tone ? { '--tone': project.tone } : {}) } as CSSProperties

  return (
    <article className={compact ? 'panel panel--compact' : 'panel'} data-reveal style={panelStyle}>
      <div className="panel-inner">
        <div className="panel-top">
          <div className="panel-title-row">
            <h3 className="panel-title">
              <Link href={href}>{project.title}</Link>
            </h3>
            <Arrow className="arrow panel-arrow" />
          </div>
          <p className="panel-desc">
            <span className="panel-meta">
              {workTypes[project.type]}, {project.facts[0]}
            </span>{' '}
            — {project.summary}
          </p>
          {project.panelLink && (
            <a className="panel-link" href={project.panelLink.href}>
              {project.panelLink.label} <ArrowOut />
            </a>
          )}
        </div>

        {shot && project.image && (
          <div className={extra ? 'panel-stage panel-stage--split' : 'panel-stage'}>
            {extra && <div className="panel-extra">{extra}</div>}
            <div className="panel-window">
              <div className="panel-window-bar" aria-hidden="true">
                <span className="dots">
                  <i />
                  <i />
                  <i />
                </span>
                {project.image.label && <span className="panel-window-label">{project.image.label}</span>}
              </div>
              <Image
                src={project.image.src}
                alt={project.image.alt}
                sizes="(min-width: 62rem) 52rem, 92vw"
                priority={priority}
              />
            </div>
          </div>
        )}

        {project.limits?.[0] && (
          <p className="panel-limit">
            <span className="panel-limit-label">Limit</span> {project.limits[0]}
          </p>
        )}
      </div>
    </article>
  )
}
