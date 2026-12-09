import { Star, ExternalLink } from 'lucide-react'
import { Section, SectionHeader, Card } from '@/components/ui'
import { siteConfig } from '@/lib/config'
import { GOOGLE_LEAVE_REVIEW_URL, resultsDisclaimer, testimonials, type Testimonial } from '@/lib/testimonials'
import { cn } from '@/lib/utils'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-gold-600" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={cn('w-4 h-4', i < rating ? 'fill-current' : 'opacity-30')} aria-hidden="true" />
      ))}
    </div>
  )
}

export function ReviewCard({ name, source, rating, subtitle, excerpt, quote }: Testimonial) {
  return (
    <Card hover={false} className="flex flex-col h-full">
      <figure className="flex flex-col h-full">
        {rating ? <Stars rating={rating} /> : null}
        <blockquote className="mt-4 flex-1 text-brand-700 leading-relaxed [&:has(details[open])>p]:hidden">
          {excerpt ? (
            <>
              <p>&ldquo;{excerpt}&rdquo;</p>
              <details className="mt-3 group">
                <summary className="cursor-pointer text-sm font-medium text-ocean-600 hover:text-ocean-700 list-none [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read the full review</span>
                  <span className="hidden group-open:inline">Hide the full review</span>
                </summary>
                <p className="mt-3 text-brand-700">&ldquo;{quote}&rdquo;</p>
              </details>
            </>
          ) : (
            <p>&ldquo;{quote}&rdquo;</p>
          )}
        </blockquote>
        <figcaption className="mt-6 pt-4 border-t border-brand-100 text-sm">
          <span className="block font-medium text-brand-800">{name}</span>
          {subtitle && <span className="block text-brand-600">{subtitle}</span>}
          <span className="block text-brand-500 text-xs mt-1">{source}</span>
        </figcaption>
      </figure>
    </Card>
  )
}

interface ReviewsSectionProps {
  title?: string
  description?: string
  variant?: 'default' | 'light' | 'warm'
  id?: string
}

/** Every review in src/lib/testimonials.ts, the Google reviews link and the results disclaimer. */
export function ReviewsSection({
  title = 'What Clients Say',
  description = 'Unedited words from public Google reviews.',
  variant = 'default',
  id = 'reviews',
}: ReviewsSectionProps) {
  if (testimonials.length === 0) return null
  return (
    <Section variant={variant} id={id}>
      <SectionHeader eyebrow="Google reviews" title={title} description={description} />
      <div
        className={cn(
          'grid grid-cols-1 gap-6 items-stretch',
          testimonials.length === 2 ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {testimonials.map((t) => (
          <ReviewCard key={t.name + t.quote.slice(0, 20)} {...t} />
        ))}
      </div>
      <div className="mt-10 text-center space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={siteConfig.location.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-ocean-600 hover:text-ocean-700 underline underline-offset-2"
          >
            Read our Google reviews <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={GOOGLE_LEAVE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-500 px-5 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50 transition-colors"
          >
            <Star className="w-4 h-4" aria-hidden="true" /> Leave a Google review
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <p className="text-sm text-brand-600">{resultsDisclaimer}</p>
      </div>
    </Section>
  )
}
