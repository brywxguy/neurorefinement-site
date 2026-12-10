import { Metadata } from 'next'
import { Button, Section, SectionHeader, Card, PriceTag } from '@/components/ui'
import { Check, Play, Calendar, MessageSquare, Gift, Heart } from 'lucide-react'
import { pricing } from '@/lib/config'
import { InterestForm } from '@/components/forms/InterestForm'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('/membership', {
  title: 'Membership — Coming Soon, Join the Waitlist',
  description: 'NeuroRefinement membership is in development: voice-guided lessons, live group classes and Q&A with Bryan. Join the waitlist to hear when it opens.',
})

// TODO(Bryan): confirm which planned features membership will include at launch, and how many
// lessons the library will have. Until it opens, these are shown as planned, and Join goes to the waitlist.
export default function MembershipPage({ searchParams }: { searchParams: { plan?: string } }) {
  const waitlistTopic =
    searchParams.plan === 'faith-function'
      ? `${pricing.membership.faithFunction.label} waitlist`
      : `${pricing.membership.standard.label} waitlist`
  return (
    <>
      <Section className="pt-12 md:pt-16">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-sm font-medium text-brand-500 uppercase tracking-wider mb-3">
            Membership &middot; Coming soon
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-brand-900 mb-6">
            Ongoing Refinement, Ongoing Support
          </h1>
          <p className="text-xl text-brand-600 leading-relaxed">
            Real change happens over time. Membership is in development, to give you the library,
            community, and live support to keep refining at your own pace. It isn&apos;t open yet:
            join the waitlist and Bryan will let you know when it is.
          </p>
        </div>
      </Section>

      <Section variant="light">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="relative border-brand-300">
            <span className="absolute -top-3 left-6 inline-block text-xs font-medium bg-brand-500 text-white px-3 py-1 rounded-full">
              Coming soon
            </span>
            <h2 className="font-display text-2xl text-brand-900 mb-2 mt-2">
              {pricing.membership.standard.label}
            </h2>
            <PriceTag price={pricing.membership.standard.price} period="month" size="lg" />
            <p className="text-brand-600 mt-4 mb-6">
              Planned: full access to the NeuroRefinement ecosystem — lessons, community, and live support.
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-brand-500 mb-3">Planned features</p>
            <div className="space-y-3 mb-8">
              {[
                { icon: <Play className="w-4 h-4" />, text: 'Full audio lesson library access' },
                { icon: <Calendar className="w-4 h-4" />, text: 'Monthly live group class' },
                { icon: <Gift className="w-4 h-4" />, text: 'New lesson drops every month' },
                { icon: <MessageSquare className="w-4 h-4" />, text: 'Monthly Q&A with Bryan' },
                { icon: <Check className="w-4 h-4" />, text: '10% off all 1:1 sessions' },
                { icon: <Check className="w-4 h-4" />, text: 'Personalized lesson pathway' },
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-brand-700">
                  <span className="text-brand-500">{benefit.icon}</span>
                  <span className="text-sm">{benefit.text}</span>
                </div>
              ))}
            </div>
            <Button href="/membership?plan=standard#waitlist" className="w-full">
              Join the Waitlist
            </Button>
          </Card>

          <Card className="relative">
            <span className="absolute -top-3 left-6 inline-block text-xs font-medium bg-brand-100 text-brand-700 px-3 py-1 rounded-full">
              Coming soon
            </span>
            <h2 className="font-display text-2xl text-brand-900 mb-2 mt-2">
              {pricing.membership.faithFunction.label}
            </h2>
            <PriceTag price={pricing.membership.faithFunction.price} period="month" size="lg" />
            <p className="text-brand-600 mt-4 mb-6">
              Planned: a smaller community space for those who want to explore movement and wellness
              through a values-based, faith-aligned lens.
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-brand-500 mb-3">Planned features</p>
            <div className="space-y-3 mb-8">
              {[
                { icon: <Heart className="w-4 h-4" />, text: 'Monthly faith-aligned discussion' },
                { icon: <Play className="w-4 h-4" />, text: 'Select audio lesson access' },
                { icon: <MessageSquare className="w-4 h-4" />, text: 'Private community space' },
                { icon: <Check className="w-4 h-4" />, text: 'Values-based encouragement' },
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-brand-700">
                  <span className="text-brand-500">{benefit.icon}</span>
                  <span className="text-sm">{benefit.text}</span>
                </div>
              ))}
            </div>
            <Button href="/membership?plan=faith-function#waitlist" variant="outline" className="w-full">
              Join the Waitlist
            </Button>
          </Card>
        </div>
      </Section>

      <Section variant="warm" id="waitlist" className="scroll-mt-20">
        <div className="max-w-xl mx-auto">
          <SectionHeader
            eyebrow="Waitlist"
            title="Join the Membership Waitlist"
            description="No payment now. Bryan will email you when membership opens."
          />
          <div className="bg-white rounded-2xl border border-brand-100/50 p-6 md:p-8">
            <InterestForm topic={waitlistTopic} sourcePage="/membership" submitLabel="Join the Waitlist" />
          </div>
        </div>
      </Section>
    </>
  )
}
