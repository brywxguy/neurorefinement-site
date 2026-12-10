import { Metadata } from 'next'
import { Button, Section, SectionHeader, Card } from '@/components/ui'
import { Play, ArrowRight, Headphones } from 'lucide-react'
import { freeLesson, lessonThemes } from '@/lib/config'
import { InterestForm } from '@/components/forms/InterestForm'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('/lessons', {
  title: 'On-Demand TML Library — Audio Movement Lessons, Start Free',
  description: `Recorded audio Transformational Movement Lessons to do anytime at home. Start with ${freeLesson.title}, a free audio lesson from NeuroRefinement in Carlsbad, CA. More themed lessons are in production; join the list to hear when they’re ready.`,
})

// Only lessons whose pages exist belong here. Theme filters stay hidden until
// there are enough lessons to filter (old ?theme= links show a notice instead).
const availableLessons = [
  {
    href: freeLesson.href,
    title: freeLesson.title,
    description: 'Your free introduction to NeuroRefinement. A gentle full-body scan and reset you can do anywhere. Free with your email.',
  },
]

export default function LessonsPage({ searchParams }: { searchParams: { theme?: string | string[] } }) {
  const themeSlug = typeof searchParams.theme === 'string' ? searchParams.theme : undefined
  const theme = lessonThemes.find((t) => t.slug === themeSlug)

  return (
    <>
      {/* Hero */}
      <Section className="pt-12 md:pt-16">
        <div className="max-w-3xl">
          <span className="inline-block text-sm font-medium text-brand-500 uppercase tracking-wider mb-3">
            Audio lessons
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-brand-900 mb-6">
            On-Demand TML Library
          </h1>
          <p className="text-xl text-brand-600 leading-relaxed mb-8">
            Recorded audio Transformational Movement Lessons to do anytime at home. Start with
            the free audio lesson, {freeLesson.title}. More themed lessons are in production.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href={freeLesson.href} variant="primary">
              <Play className="mr-2 w-4 h-4" /> Try the {freeLesson.label}
            </Button>
            <Button href="#notify" variant="outline">
              Get Notified About New Lessons
            </Button>
          </div>
        </div>
      </Section>

      {theme && (
        <Section variant="light" className="!py-10">
          <div role="status" className="max-w-3xl mx-auto rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center">
            <p className="font-display text-xl text-brand-900 mb-2">{theme.label} lessons are in production</p>
            <p className="text-brand-600 mb-4">
              There aren&apos;t any {theme.label.toLowerCase()} lessons yet. Try the free lesson below, and
              leave your email to hear when they&apos;re ready.
            </p>
            <Button href="#notify" size="sm">Notify Me</Button>
          </div>
        </Section>
      )}

      {/* Available lessons */}
      <Section>
        <SectionHeader eyebrow="Available now" title="Lesson Library" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {availableLessons.map((lesson) => (
            <Card key={lesson.href} href={lesson.href} className="group">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">gentle</span>
                <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-brand-100 text-brand-700">Free</span>
              </div>
              <h3 className="font-display text-lg text-brand-800 mb-2 group-hover:text-brand-600 transition-colors">
                {lesson.title}
              </h3>
              <p className="text-sm text-brand-600 leading-relaxed mb-4">{lesson.description}</p>
              <span className="text-sm text-brand-600 flex items-center gap-1 group-hover:text-brand-800 transition-colors">
                Listen Now <ArrowRight className="w-3 h-3" />
              </span>
            </Card>
          ))}
          <div className="rounded-2xl border border-dashed border-brand-200 p-6 md:p-8 flex flex-col justify-center">
            <Headphones className="w-8 h-8 text-brand-500 mb-3" aria-hidden="true" />
            <h3 className="font-display text-lg text-brand-800 mb-2">More lessons coming</h3>
            <p className="text-sm text-brand-600 leading-relaxed">
              Bryan is recording more voice-guided lessons. Leave your email below to hear when
              they&apos;re available.
            </p>
          </div>
        </div>
      </Section>

      {/* Notify */}
      <Section variant="warm" id="notify" className="scroll-mt-20">
        <div className="max-w-xl mx-auto">
          <SectionHeader
            eyebrow="Coming soon"
            title="Get Notified About New Lessons"
            description="New voice-guided lessons and the membership are in development. Bryan will let you know when they open."
          />
          <div className="bg-white rounded-2xl border border-brand-100/50 p-6 md:p-8">
            <InterestForm
              topic={theme ? `New voice-guided lessons (${theme.label})` : 'New voice-guided lessons'}
              sourcePage="/lessons"
            />
          </div>
        </div>
      </Section>

      {/* Disclaimer */}
      <Section variant="light">
        <div className="container-narrow text-center">
          <p className="text-sm text-brand-600 leading-relaxed">
            <strong>Important:</strong> These lessons are educational wellness content, not medical treatment.
            They are not intended to diagnose, treat, cure, or prevent any medical condition.
            If you have a medical condition, recent injury, or are pregnant, please consult your
            healthcare provider before beginning. If any movement causes discomfort, please stop
            and modify as needed.
          </p>
        </div>
      </Section>
    </>
  )
}
