import { Metadata } from 'next'
import { Button, Section } from '@/components/ui'
import { ArrowRight } from 'lucide-react'
import { InterestForm } from '@/components/forms/InterestForm'
import { pageMetadata } from '@/lib/metadata'

// No posts are published yet, so this page stays out of the nav, footer and sitemap, and is
// noindex. When posts exist (each with a real /blog/[slug] page), list them here and drop `robots`.
export const metadata: Metadata = pageMetadata('/blog', {
  title: 'Blog — Movement, Neuroplasticity & Mindful Living',
  description: 'Articles on gentle movement, neuroplasticity and the Anat Baniel Method are on the way. Leave your email to hear when the first ones are published.',
  robots: { index: false, follow: true },
})

export default function BlogPage() {
  return (
    <Section className="pt-12 md:pt-16">
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-block text-sm font-medium text-brand-500 uppercase tracking-wider mb-3">Blog</span>
        <h1 className="font-display text-4xl md:text-5xl text-brand-900 mb-6">
          Movement, Neuroplasticity &amp; Mindful Living
        </h1>
        <p className="text-lg text-brand-600 leading-relaxed mb-8">
          Articles are on the way. In the meantime, the Research page collects the studies and
          books behind the method.
        </p>
        <Button href="/research" variant="outline">
          See the Research <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
      <div className="max-w-xl mx-auto mt-12 bg-white rounded-2xl border border-brand-100/50 p-6 md:p-8">
        <h2 className="font-display text-2xl text-brand-900 mb-4 text-center">Get notified about new articles</h2>
        <InterestForm topic="New blog articles" sourcePage="/blog" />
      </div>
    </Section>
  )
}
