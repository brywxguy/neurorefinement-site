import { Metadata } from 'next'
import Link from 'next/link'
import { Button, Section, SectionHeader, Card, PriceTag, FAQ } from '@/components/ui'
import { ArrowRight, Calendar, Users, MapPin, Clock, CheckCircle, Video } from 'lucide-react'
import { classSeries, pricing, siteConfig } from '@/lib/config'
import { pageMetadata } from '@/lib/metadata'
import { InterestForm } from '@/components/forms/InterestForm'

export const metadata: Metadata = pageMetadata('/classes', {
  title: 'Live TML Lessons — Transformational Movement Lessons, 1:1 or Group',
  description: 'Individual or group Transformational Movement Lessons from Carlsbad, CA, including Seated Ease, a 6-week live Zoom series starting January 19, 2027.',
})

const seriesDateRange = (s: (typeof classSeries)[number]) => `${s.dates[0]}–${s.dates[s.dates.length - 1]}, ${s.year}`

export default function ClassesPage() {
  return (
    <>
      <Section className="pt-12 md:pt-16">
        <div className="max-w-3xl">
          <span className="inline-block text-sm font-medium text-brand-500 uppercase tracking-wider mb-3">
            Live TML Lessons
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-brand-900 mb-6">
            Transformational Movement Lessons
          </h1>
          <p className="text-xl text-brand-600 leading-relaxed mb-4">
            Guided movement explorations based on the work of Moshe Feldenkrais.
            Increase awareness, reduce unnecessary effort, and expand your movement options
            — one-on-one or in a supportive small group.
          </p>
          <p className="text-lg text-brand-500 leading-relaxed mb-8">
            Live TML lessons are offered one-on-one by request or in a group, in person or on
            Zoom. For anytime practice, the On-Demand TML Library has recorded audio lessons.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            {classSeries.map((s) => (
              <Button key={s.id} href={`#${s.id}`} size="lg">
                Register for {s.title} <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            ))}
            <Button href="#notify" variant="outline" size="lg">
              Get Notified About Future Classes
            </Button>
          </div>
        </div>
      </Section>

      {/* What to Expect */}
      <Section variant="light">
        <SectionHeader
          eyebrow="What to expect"
          title="Your Class Experience"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="space-y-4">
            {[
              // TODO(Bryan): decide this wording before adding demo clips (e.g. "optional demos for orientation").
              'Guided verbal instructions — no demonstrations to copy',
              'Gentle, slow movements performed lying down or sitting',
              'Focus on awareness and quality, not repetition or effort',
              'Suitable for all ages and fitness levels',
              'Each class is a unique exploration — no two are the same',
            ].map((item, i) => (
              <div key={i} className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <span className="text-brand-700">{item}</span>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-6 border border-brand-100/50">
            <h3 className="font-display text-lg text-brand-800 mb-4">What to bring</h3>
            <ul className="space-y-2 text-sm text-brand-600">
              <li>Comfortable, loose-fitting clothes</li>
              <li>A moving blanket or similar flat, slightly weighted blanket (yoga mats tend to be too grippy), or a carpeted floor is just fine</li>
              <li>A small towel for under your head</li>
              <li>Water bottle</li>
              <li>An open mind and sense of curiosity</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Pricing — TODO(Bryan): keep or hide the 6-Week Series and Monthly Unlimited Pass until classes run? */}
      <Section variant="warm">
        <SectionHeader eyebrow="Pricing" title="Class Options" description={siteConfig.location.groupClasses} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <Card className="text-center">
            <h3 className="font-display text-lg text-brand-800 mb-2">{pricing.classes.dropIn.label}</h3>
            <PriceTag price={pricing.classes.dropIn.price} />
            <p className="text-xs text-brand-600 mt-3">No commitment required</p>
          </Card>
          <Card className="text-center border-brand-300">
            <span className="inline-block text-xs font-medium bg-brand-500 text-white px-3 py-1 rounded-full mb-4">Best Value</span>
            <h3 className="font-display text-lg text-brand-800 mb-2">{pricing.classes.series6.label}</h3>
            <PriceTag price={pricing.classes.series6.price} />
            <p className="text-xs text-brand-500 mt-2">${pricing.classes.series6.perSession}/class</p>
          </Card>
          <Card className="text-center">
            <h3 className="font-display text-lg text-brand-800 mb-2">{pricing.classes.monthlyPass.label}</h3>
            <PriceTag price={pricing.classes.monthlyPass.price} period="month" />
          </Card>
        </div>
      </Section>

      {/* Schedule: scheduled series (from config), then a notify signup for future classes */}
      <Section id="schedule">
        <SectionHeader
          eyebrow="Schedule"
          title="Upcoming Classes"
          description="Register below and Bryan will confirm your spot by email. Zoom details are sent privately to registrants."
        />
        <div className="space-y-10 max-w-5xl mx-auto">
          {classSeries.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-2xl border border-brand-100/50 p-6 md:p-8 scroll-mt-24"
            >
              <div>
                <span className="inline-block text-xs font-medium bg-brand-500 text-white px-3 py-1 rounded-full mb-4">
                  Starts {s.dates[0]}, {s.year}
                </span>
                <h3 className="font-display text-3xl text-brand-900 mb-1">{s.title}</h3>
                <p className="text-brand-600 mb-4">{s.subtitle}</p>
                <p className="text-brand-700 leading-relaxed mb-6">{s.description}</p>
                <dl className="space-y-3 text-sm text-brand-700">
                  <div className="flex gap-3">
                    <dt className="sr-only">When</dt>
                    <Clock className="w-5 h-5 text-brand-500 shrink-0" aria-hidden="true" />
                    <dd>{s.day}, {s.time}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="sr-only">Dates</dt>
                    <Calendar className="w-5 h-5 text-brand-500 shrink-0" aria-hidden="true" />
                    <dd>{s.dates.join(', ')}, {s.year} ({s.sessions} sessions)</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="sr-only">Where</dt>
                    <Video className="w-5 h-5 text-brand-500 shrink-0" aria-hidden="true" />
                    <dd>{s.format}. The Zoom link is emailed privately after you register.</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="sr-only">Price</dt>
                    <CheckCircle className="w-5 h-5 text-brand-500 shrink-0" aria-hidden="true" />
                    <dd>
                      <strong className="text-brand-900">${s.price}</strong> {s.priceNote}. {s.enrollmentNote}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="lg:border-l lg:border-brand-100 lg:pl-8">
                <h4 className="font-display text-xl text-brand-900 mb-4">Register for {s.title}</h4>
                <InterestForm
                  topic={`${s.title} registration (${s.day}, ${seriesDateRange(s)})`}
                  sourcePage="/classes"
                  submitLabel={`Request a Spot in ${s.title}`}
                  successTitle="Request received"
                  message={`Registration request: ${s.title}, ${s.day} ${s.time}, ${seriesDateRange(s)}. $${s.price} ${s.priceNote}.`}
                  successMessage="Thanks! Bryan will email you to confirm your spot and send the Zoom details privately."
                  footnote="Your spot is confirmed by email from Bryan."
                />
              </div>
            </article>
          ))}
        </div>
        <div id="notify" className="max-w-xl mx-auto mt-12 bg-white rounded-2xl border border-brand-100/50 p-6 md:p-8 scroll-mt-24">
          <div className="text-center mb-6">
            <Calendar className="w-10 h-10 text-brand-500 mx-auto mb-3" aria-hidden="true" />
            <h3 className="font-display text-xl text-brand-900">Get notified about future classes</h3>
            <p className="text-sm text-brand-600 mt-2">{siteConfig.location.groupClasses}</p>
          </div>
          <InterestForm topic="Group TML class schedule" sourcePage="/classes" submitLabel="Notify Me About Classes" />
          <p className="text-sm text-brand-600 text-center mt-6">
            Prefer one-on-one?{' '}
            <Link href="/contact" className="text-ocean-600 hover:text-ocean-700 underline underline-offset-2">
              Ask about an individual TML lesson
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* Waiver Notice */}
      <Section variant="light">
        <div className="container-narrow text-center">
          <p className="text-sm text-brand-600">
            <strong>Note:</strong> All class participants are required to complete a waiver
            form before their first class. A link to the waiver will be provided upon
            registration. Please consult your healthcare provider before beginning any new
            movement practice.
          </p>
        </div>
      </Section>
    </>
  )
}
