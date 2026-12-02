import type { Metadata } from 'next'
import { site } from '@/content/site'

/** The generated social card (app/opengraph-image.tsx). */
const image = { url: '/opengraph-image', width: 1200, height: 630, alt: `${site.name}, ${site.role}` }

/**
 * Page metadata with matching Open Graph and Twitter previews. Setting
 * `openGraph` on a page replaces the layout's, so the image is restated here.
 */
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
}): Metadata {
  const full = `${title} | ${site.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, type, siteName: site.name, locale: 'en_GB', images: [image] },
    twitter: { card: 'summary_large_image', title: full, description, images: [image] },
  }
}
