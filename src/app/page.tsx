import Link from 'next/link'
import Image from 'next/image'
import { Button, Section, SectionHeader, Card } from '@/components/ui'
import { siteConfig, pricing, booking, otherLessonsNote, freeLesson, offerings } from '@/lib/config'
import { VisitStrip } from '@/components/booking/VisitStrip'
import { ReviewsSection } from '@/components/reviews/Reviews'
import { ArrowRight, Play, Brain, Heart, Sparkles, Users, Waves, Target, Sun, Baby, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { HOME_TITLE, pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('/', { absoluteTitle: HOME_TITLE })

export default function HomePage() {
  return (
    <>
      {/* ============================================================
          HERO
          ============================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-sand-50 to-sand-50 grain">
        <div className="container-wide relative z-10 pt-16 pb-20 md:pt-24 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 text-sm font-medium rounded-full mb-6">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              Neuroplasticity-based movement learning
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-brand-900 mb-6 leading-tight">
              Refine Movement.
              <br />
              <span className="text-brand-500">Revitalize Life.</span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-600 leading-relaxed mb-4 max-w-2xl">
              Gentle, science-informed ABM NeuroMovement lessons that help your brain
              find new options for ease, function, and vitality.
            </p>
            <p className="mb-10 text-lg text-brand-600 max-w-2xl">
              Based on the work of Moshe Feldenkrais and the Anat Baniel Method&reg; NeuroMovement&reg;.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/start-here" size="lg">
                Start Here — Take the Quiz
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button href="/functional-synthesis#booking" variant="outline" size="lg">
                <Phone className="mr-2 w-5 h-5" />
                Book a {booking.events.freeCall.label}
              </Button>
            </div>
            <p className="mt-4 text-sm text-brand-600">
              {booking.events.freeCall.label}: {booking.events.freeCall.duration} minutes on {booking.events.freeCall.format}, no cost.
              First lesson ${pricing.abm.newClientLesson.price}; then ${pricing.abm.session.price} per {pricing.abm.session.label}.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <Image
                src="/images/bryan-headshot.jpg"
                alt="Bryan Thunstrom"
                width={56}
                height={56}
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-card"
              />
              <div className="text-sm">
                <p className="font-medium text-brand-800">Bryan Thunstrom, certified Anat Baniel Method&reg; practitioner</p>
                <p className="text-brand-600">
                  Trained under Anat Baniel &middot;{' '}
                  <a href="#reviews" className="text-ocean-600 hover:text-ocean-700 underline underline-offset-2">
                    Read client reviews
                  </a>
                </p>
                <p className="text-brand-600">{siteConfig.location.heroLine}</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hidden lg:block relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-warm-lg">
              {/* TODO(Bryan): source is only 476×336 and looks soft on retina screens. Replace with a
                  high-resolution photo of Bryan teaching (at least 1600px tall). */}
              <Image
                src="/images/hero-atm-class.jpeg"
                alt="Students lying on mats during a gentle group movement lesson"
                width={476}
                height={336}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover w-full h-full grayscale"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card border border-brand-100/50 px-5 py-3">
              <p className="text-xs font-medium text-brand-600">Neuroplasticity-based movement</p>
              <p className="text-xs text-brand-600">Gentle &middot; Precise &middot; Transformative</p>
            </div>
          </div>
          </div>

          {/* Decorative concentric ring watermarks */}
          <svg className="absolute -top-20 -right-20 w-[500px] h-[500px] opacity-[0.07]" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="60" cy="60" r="55" stroke="#2A4E5E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="46" stroke="#2A4E5E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="37" stroke="#3B6F8E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="28" stroke="#3B6F8E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="19" stroke="#2A4E5E" strokeWidth="4" />
            <circle cx="60" cy="60" r="10" stroke="#2A4E5E" strokeWidth="4" />
            <circle cx="60" cy="60" r="3" fill="#D4A853" />
          </svg>
          <svg className="absolute bottom-0 -left-16 w-[300px] h-[300px] opacity-[0.05]" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="60" cy="60" r="55" stroke="#2A4E5E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="46" stroke="#2A4E5E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="37" stroke="#3B6F8E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="28" stroke="#3B6F8E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="19" stroke="#2A4E5E" strokeWidth="4" />
            <circle cx="60" cy="60" r="10" stroke="#2A4E5E" strokeWidth="4" />
            <circle cx="60" cy="60" r="3" fill="#D4A853" />
          </svg>
        </div>
      </section>

      {/* ============================================================
          WHO IT'S FOR — Customer Segments
          ============================================================ */}
      <Section variant="light">
        <SectionHeader
          eyebrow="Who this is for"
          title="Find Your Path to Ease"
          description="Whether you're an athlete refining performance, someone navigating chronic pain, or simply seeking more vitality — there's a place for you here."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Waves className="w-7 h-7" />,
              title: 'Active Adults & Athletes',
              description: 'Surfers, skiers, and weekend warriors seeking better coordination, balance, and more adaptable, resilient movement.',
              href: '/start-here',
            },
            {
              icon: <Sun className="w-7 h-7" />,
              title: 'Older Adults',
              description: 'Improve balance and steadiness, and move with more confidence and vitality. Gentle lessons that respect where you are today.',
              href: '/start-here',
            },
            {
              icon: <Target className="w-7 h-7" />,
              title: 'Busy Professionals',
              description: 'Release neck and shoulder tension, improve posture, and breathe easier, even after long days at a desk.',
              href: '/start-here',
            },
            {
              icon: <Heart className="w-7 h-7" />,
              title: 'Living with Chronic Pain',
              description: 'Thoracic Outlet Syndrome, nerve pain, or persistent aches? Discover a gentle, neuroplasticity-based way to move with more ease, instead of forcing through pain.',
              href: '/start-here',
            },
            {
              icon: <Brain className="w-7 h-7" />,
              title: 'After a Stroke or Brain Injury',
              description: 'The brain needs new information, not repetitive drilling. Gentle, varied lessons are designed to give your nervous system rich new information to learn from, alongside the care you already receive.',
              href: '/functional-synthesis#stroke-brain-injury',
            },
            {
              icon: <Baby className="w-7 h-7" />,
              title: 'Children with Special Needs',
              description: 'Playful, brain-based movement lessons that help children discover new ways to move and learn, always with a parent or guardian present.',
              href: '/children',
            },
          ].map((segment) => (
            <Card key={segment.title} href={segment.href} className="group text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-50 text-brand-500 mb-5 group-hover:bg-brand-100 transition-colors">
                {segment.icon}
              </div>
              <h3 className="font-display text-xl text-brand-800 mb-3">{segment.title}</h3>
              <p className="text-sm text-brand-600 leading-relaxed">{segment.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ============================================================
          HOW IT WORKS — Start Here
          ============================================================ */}
      <Section variant="warm">
        <SectionHeader
          eyebrow="How it works"
          title="Three Steps to Getting Started"
          description="No pressure, no complicated intake process. Just a simple path to discovering what your brain and body are capable of."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            {
              step: '01',
              title: 'Take the Questionnaire',
              description: "Tell us what's going on — your concerns, goals, and movement history. It takes about 3 minutes.",
              cta: { label: 'Start Here', href: '/start-here' },
            },
            {
              step: '02',
              title: 'Try a Free Lesson',
              description: 'Experience a gentle guided audio lesson, free with your email. No equipment needed — just a comfortable place to lie down.',
              cta: { label: freeLesson.label, href: freeLesson.href },
            },
            {
              step: '03',
              title: 'Book or Browse',
              description: `Ready for more? Book a ${booking.events.freeCall.label} or your ${booking.events.newClientLesson.label}, or ask about individual TML lessons.`,
              cta: { label: 'See Options', href: '/work-with-me' },
            },
          ].map((step) => (
            <div key={step.step} className="text-center">
              <span className="inline-block font-display text-5xl text-brand-400 mb-4" aria-hidden="true">
                {step.step}
              </span>
              <h3 className="font-display text-xl text-brand-800 mb-3">{step.title}</h3>
              <p className="text-brand-600 leading-relaxed mb-5">{step.description}</p>
              <Button href={step.cta.href} variant="ghost" size="sm">
                {step.cta.label} <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </Section>

      {/* ============================================================
          SERVICES OVERVIEW
          ============================================================ */}
      <Section>
        <SectionHeader
          eyebrow="Services"
          title="How We Work Together"
          description="From precision 1:1 hands-on sessions to live and on-demand TML lessons — choose the format that fits your life."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Brain className="w-6 h-6" />,
              title: offerings.functionalSynthesis.title,
              subtitle: offerings.functionalSynthesis.subtitle,
              description: 'Gentle, precise movement lessons guided by touch. Your brain learns new patterns for better coordination, greater ease, and expanded possibilities. Many people also report less pain and tension.',
              price: `$${pricing.abm.session.price} · about ${pricing.abm.session.duration} min`,
              href: '/functional-synthesis',
            },
            {
              icon: <Users className="w-6 h-6" />,
              title: offerings.liveTml.title,
              subtitle: offerings.liveTml.subtitle,
              description: 'Guided explorations that increase awareness, reduce effort, and open new movement options, one-on-one or in a small group.',
              price: `Group from $${pricing.classes.dropIn.price}`,
              href: '/classes',
            },
            {
              icon: <Play className="w-6 h-6" />,
              title: offerings.onDemandTml.title,
              subtitle: offerings.onDemandTml.subtitle,
              description: `Start with the ${freeLesson.label}, ${freeLesson.title}: a gentle guided audio lesson you can do at home, free with your email. More themed lessons are in production.`,
              price: 'Free lesson available now',
              href: '/lessons',
            },
          ].map((service) => (
            <Card key={service.title} href={service.href} className="group flex gap-5">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                {service.icon}
              </div>
              <div>
                <h3 className="font-display text-xl text-brand-800 mb-1">{service.title}</h3>
                <p className="text-sm text-brand-500 mb-2">{service.subtitle}</p>
                <p className="text-sm text-brand-600 leading-relaxed mb-3">{service.description}</p>
                <span className="text-sm font-medium text-brand-500">{service.price}</span>
              </div>
            </Card>
          ))}
        </div>
        <p className="text-center text-brand-600 leading-relaxed mt-8 max-w-2xl mx-auto">{otherLessonsNote}</p>
      </Section>

      {/* ============================================================
          ABOUT / TRUST
          ============================================================ */}
      <Section variant="warm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-sm font-medium text-brand-500 uppercase tracking-wider mb-3">
              About Bryan
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-brand-900 mb-6">
              I Know What It&apos;s Like When Your Body Won&apos;t Cooperate
            </h2>
            <div className="space-y-4 text-brand-700 leading-relaxed">
              <p>
                For nearly two decades, persistent Lyme disease and bilateral Thoracic Outlet
                Syndrome reshaped my life. The nerve pain, fatigue, and physical limitations
                taught me something that no textbook could: when you can&apos;t force your way
                through, you learn to refine your way forward.
              </p>
              <p>
                That journey led me to the Anat Baniel Method&reg; NeuroMovement&reg; — a
                gentle, neuroplasticity-based approach developed by Anat Baniel, a former student
                of Dr. Moshe Feldenkrais. It taught my brain to find new options where I thought
                none existed. As a certified ABM practitioner and strengths-based coach, I now
                help others discover the same thing.
              </p>
              <p>
                Whether you&apos;re navigating chronic pain, chasing athletic performance, or
                simply wanting to feel more at home in your body — I&apos;m here to help your
                brain learn its way to something better.
              </p>
            </div>
            <div className="mt-8 flex gap-4">
              <Button href="/about" variant="outline" size="sm">
                Full Story <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
              <Button href="/start-here" size="sm">
                Work With Me
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-warm-lg">
              <Image
                src="/images/bryan-headshot.jpeg"
                alt="Bryan Thunstrom — ABM NeuroMovement Practitioner, Carlsbad CA"
                width={800}
                height={1000}
                className="object-cover w-full h-full"
              />
            </div>
            {/* Credential badges */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card border border-brand-100/50 px-5 py-3">
              <p className="text-xs font-medium text-brand-600">Certified ABM® Practitioner</p>
            </div>
          </div>
        </div>
      </Section>

      <ReviewsSection description="Unedited words from public Google reviews of Bryan's lessons." />

      {/* ============================================================
          PLAN YOUR VISIT
          ============================================================ */}
      <Section variant="light">
        <SectionHeader
          eyebrow="Plan your visit"
          title="Getting Started Is Simple"
          description={`Start with a ${booking.events.freeCall.label} (${booking.events.freeCall.duration} minutes on ${booking.events.freeCall.format}). Your first in-person visit is a ${pricing.abm.newClientLesson.label}: ${pricing.abm.newClientLesson.duration} minutes, $${pricing.abm.newClientLesson.price}, with extra time for discovery and conversation. After that, sessions are about ${pricing.abm.session.duration} minutes, $${pricing.abm.session.price}.`}
        />
        <VisitStrip showIntroCall={false} />
        <div className="text-center mt-8">
          <Button href="/functional-synthesis#booking" size="lg">
            Book a {booking.events.freeCall.label} <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </Section>

      {/* ============================================================
          MEMBERSHIP CTA
          ============================================================ */}
      <Section variant="dark" className="relative grain">
        <svg className="absolute -bottom-10 -left-10 w-[300px] h-[300px] opacity-[0.05]" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="60" cy="60" r="55" stroke="#c0d9ee" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="46" stroke="#c0d9ee" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="37" stroke="#adc7d3" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="28" stroke="#adc7d3" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="19" stroke="#c0d9ee" strokeWidth="4" />
            <circle cx="60" cy="60" r="10" stroke="#c0d9ee" strokeWidth="4" />
            <circle cx="60" cy="60" r="3" fill="#D4A853" />
          </svg>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <span className="inline-block text-sm font-medium text-brand-300 uppercase tracking-wider mb-3">
            Membership &middot; Coming soon
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-6">
            Ongoing Refinement, Ongoing Support
          </h2>
          <p className="text-lg text-brand-200 leading-relaxed mb-8">
            A NeuroRefinement membership is in development: a growing library of voice-guided
            lessons, live group classes, and Q&amp;A with Bryan. Join the waitlist to hear when
            it opens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/membership#waitlist" variant="primary" size="lg">
              Join the Waitlist
            </Button>
            <Button href="/start-here" variant="outline" size="lg" className="border-brand-400 text-brand-200 hover:bg-brand-800">
              Not Sure? Start Here
            </Button>
          </div>
        </div>
      </Section>

      {/* ============================================================
          FINAL CTA
          ============================================================ */}
      <Section variant="warm">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl text-brand-900 mb-4">
            Your Brain Already Knows How to Learn.
            <br />
            <span className="text-brand-500">Let&apos;s Remind It.</span>
          </h2>
          <p className="text-lg text-brand-600 leading-relaxed mb-8">
            Take the 3-minute questionnaire and get your personalized starting point —
            plus a free movement lesson.
          </p>
          <Button href="/start-here" size="lg">
            Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </Section>
    </>
  )
}
