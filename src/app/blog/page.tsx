import { Metadata } from 'next'
import { Section, Card } from '@/components/ui'
import { Clock, ArrowRight } from 'lucide-react'
import { pageMetadata } from '@/lib/metadata'
import { ARTICLE_AUTHOR, articles, readingMinutes } from '@/lib/articles'

export const metadata: Metadata = pageMetadata('/blog', {
  title: 'Blog — Movement, Neuroplasticity & Mindful Living',
  description:
    'Plain-language articles on the Anat Baniel Method NeuroMovement, the work of Moshe Feldenkrais, aging and vitality, living with pain, children with special needs, and the brain’s capacity to learn.',
})

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export default function BlogPage() {
  return (
    <>
      <Section className="pt-12 md:pt-16">
        <div className="max-w-3xl">
          <span className="inline-block text-sm font-medium text-brand-500 uppercase tracking-wider mb-3">Blog</span>
          <h1 className="font-display text-4xl md:text-5xl text-brand-900 mb-6">
            Movement, Neuroplasticity &amp; Mindful Living
          </h1>
          <p className="text-xl text-brand-600 leading-relaxed">
            Plain-language articles by {ARTICLE_AUTHOR} on how the brain learns to move, and how
            gentle, attentive lessons fit into everyday life.
          </p>
        </div>
      </Section>

      <Section variant="light" className="pt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((post) => (
            <Card key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col">
              <span className="inline-block text-xs font-medium text-brand-500 uppercase tracking-wider mb-2">
                {post.category}
              </span>
              <h2 className="font-display text-2xl text-brand-900 mb-3 group-hover:text-brand-600 transition-colors">
                {post.title}
              </h2>
              <p className="text-brand-600 leading-relaxed mb-4 flex-1">{post.description}</p>
              <div className="flex items-center justify-between text-sm text-brand-500">
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {readingMinutes(post.body)} min read
                  </span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
                <span className="flex items-center gap-1 text-brand-600">
                  Read <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
