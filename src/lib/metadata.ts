import type { Metadata } from 'next'
import { siteConfig } from '@/lib/config'

export const DEFAULT_TITLE = `${siteConfig.name} — ${siteConfig.tagline}`

// "Feldenkrais" stays descriptive (based on the work of…), never a label for Bryan's services.
export const HOME_TITLE = `Anat Baniel Method Lessons in Carlsbad, Based on the Work of Moshe Feldenkrais | ${siteConfig.name}`

type PageMeta = { title?: string; description?: string; absoluteTitle?: string } & Omit<
  Metadata,
  'title' | 'description' | 'openGraph' | 'twitter'
>

/**
 * Per-page metadata whose Open Graph / Twitter tags match the page's own tab title and
 * description. Next.js replaces (not merges) a parent's `openGraph`, doesn't apply the title
 * template to it, and a layout with a plain title stops the template for pages below it — so
 * the full title is set as absolute and the description is always explicit.
 * Relative `path`s resolve against `metadataBase` (the www host) for og:url and the canonical.
 * A page's own `openGraph` drops the inherited file-based image, so the generated
 * app/opengraph-image.tsx card is referenced explicitly.
 */
const SOCIAL_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: `${siteConfig.name} — ${siteConfig.tagline}` }

export function pageMetadata(path: string, { title, description, absoluteTitle, ...rest }: PageMeta = {}): Metadata {
  const fullTitle = absoluteTitle ?? (title ? `${title} | ${siteConfig.name}` : DEFAULT_TITLE)
  const socialDescription = description ?? siteConfig.description
  return {
    title: { absolute: fullTitle },
    description: socialDescription,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description: socialDescription,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: socialDescription,
      images: [SOCIAL_IMAGE.url],
    },
    ...rest,
  }
}
