import { MetadataRoute } from 'next'
import { freeLesson, siteConfig } from '@/lib/config'

type Entry = [path: string, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'], priority: number]

// Public, indexable pages only. /blog stays out until posts exist; /intake and /book/client are private.
const pages: Entry[] = [
  ['', 'weekly', 1],
  ['/about', 'monthly', 0.8],
  ['/work-with-me', 'monthly', 0.9],
  ['/functional-synthesis', 'monthly', 0.9],
  ['/children', 'monthly', 0.8],
  ['/classes', 'weekly', 0.7],
  ['/coaching', 'monthly', 0.7],
  ['/lessons', 'weekly', 0.7],
  ['/bundles', 'monthly', 0.6],
  ['/membership', 'monthly', 0.5],
  ['/faq', 'monthly', 0.6],
  ['/research', 'monthly', 0.6],
  ['/contact', 'monthly', 0.6],
  ['/start-here', 'monthly', 0.8],
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const entries = freeLesson.href.startsWith('/') ? [...pages, [freeLesson.href, 'monthly', 0.7] as Entry] : pages
  return entries.map(([path, changeFrequency, priority]) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
