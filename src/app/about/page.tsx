import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Button, Section, SectionHeader, ImageCaption } from '@/components/ui'
import { ReviewsSection } from '@/components/reviews/Reviews'
import { ArrowRight, Award, Heart, Brain, Lightbulb, Users } from 'lucide-react'
import { siteConfig } from '@/lib/config'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('/about', {
  title: 'About Bryan Thunstrom',
  description: 'Bryan Thunstrom is a certified Anat Baniel Method NeuroMovement practitioner in Carlsbad, CA. Learn about his journey from chronic illness to helping others refine movement and renew life.',
})

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-sm font-medium text-brand-500 uppercase tracking-wider mb-3">
              About
            </span>
            <h1 className="font-display text-4xl md:text-5xl text-brand-900 mb-6">
              From Pain to Practitioner
            </h1>
            <div className="space-y-4 text-brand-700 leading-relaxed text-lg">
              <p>
                I&apos;m Bryan Thunstrom — a certified Anat Baniel Method&reg;
                NeuroMovement&reg; practitioner, strengths-based coach, and someone who
                understands chronic pain from the inside out.
              </p>
              <p>
                For nearly twenty years, persistent Lyme disease and bilateral Thoracic
                Outlet Syndrome have been my daily companions. The nerve pain, fatigue, and
                physical limitations didn&apos;t just change what I could do — they
                fundamentally changed how I think about movement, learning, and possibility.
              </p>
            </div>
          </div>
          <div>
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/images/bryan-headshot.jpg"
                alt="Bryan Thunstrom — Certified ABM NeuroMovement Practitioner"
                width={600}
                height={750}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </Section>

      {/* My Journey */}
      <Section variant="light">
        <div className="container-narrow">
          <h2 className="font-display text-3xl md:text-4xl text-brand-900 mb-8 text-center">
            The Journey That Shaped Everything
          </h2>
          <div className="prose-nr">
            <p>
              When your body won&apos;t cooperate — when the things everyone takes for granted
              become daily negotiations — you learn something important: <strong>forcing
              doesn&apos;t work</strong>. Pushing harder through nerve pain doesn&apos;t make
              it go away. Gritting your teeth through fatigue doesn&apos;t build resilience.
              There had to be another way.
            </p>
            <p>
              That search led me to the Anat Baniel Method — a gentle, brain-based approach
              rooted in the science of neuroplasticity. Instead of forcing muscles to comply,
              ABM works with the brain&apos;s natural ability to learn and reorganize. Gentle
              movement, careful attention, and variation — that&apos;s how the nervous system
              discovers new options.
            </p>
            <p>
              The difference was profound. Not a cure — I want to be honest about that — but
              a fundamentally different relationship with my body. More options where I thought
              I had none. More ease where I expected only struggle. More possibility in the
              places I&apos;d written off.
            </p>
            <p>
              I became a certified practitioner because I wanted others to experience what I
              discovered: <strong>your brain already knows how to learn. Sometimes it just
              needs the right conditions to remember.</strong>
            </p>
          </div>
        </div>
      </Section>

      {/* Credentials and Philosophy */}
      <Section variant="warm">
        <SectionHeader
          eyebrow="Credentials & Philosophy"
          title="What I Bring to This Work"
        />
        <p className="max-w-3xl mx-auto -mt-4 mb-10 flex items-start justify-center gap-3 text-center text-brand-700">
          <Heart className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Lived experience:</strong> nearly two decades navigating persistent Lyme disease and
            bilateral Thoracic Outlet Syndrome. I know chronic pain from the inside.
          </span>
        </p>
        {/* Cards mirror "Here's how the pieces fit together" below. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Award className="w-6 h-6" />,
              title: 'Anat Baniel Method® NeuroMovement®',
              description: 'Certified practitioner, trained directly under Anat Baniel. Hands-on Functional Synthesis lessons are the foundation of the work.',
            },
            {
              icon: <Users className="w-6 h-6" />,
              title: 'Transformational Movement Lessons',
              description: 'Live lessons, one-on-one or in a group, based on the work of Moshe Feldenkrais, plus an on-demand library of audio lessons you can do at home.',
            },
            {
              icon: <Brain className="w-6 h-6" />,
              title: 'Strengths-Based Coaching',
              description: 'Using CliftonStrengths to help people align their natural strengths with their goals and movement.',
            },
            {
              icon: <Lightbulb className="w-6 h-6" />,
              title: 'Mindful Reframing',
              description: 'Inspired by the research of Harvard psychologist Ellen Langer: actively noticing what’s new, questioning the stories we tell about our limits, and staying open to possibility. It pairs naturally with NeuroMovement.',
            },
          ].map((cred) => (
            <div key={cred.title} className="bg-white rounded-2xl p-6 border border-brand-100/50">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center mb-4">
                {cred.icon}
              </div>
              <h3 className="font-display text-lg text-brand-800 mb-2">{cred.title}</h3>
              <p className="text-sm text-brand-600 leading-relaxed">{cred.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* My Approach */}
      <Section>
        <div className="container-narrow">
          <h2 className="font-display text-3xl md:text-4xl text-brand-900 mb-8 text-center">
            The NeuroRefinement Approach
          </h2>
          <div className="prose-nr">
            <p>
              NeuroRefinement isn&apos;t about doing exercises. It&apos;s about teaching your
              brain to <em>learn</em> — through awareness, attention, and gentle variation.
              When you combine that with an understanding of your natural strengths and a
              willingness to reframe old assumptions, real change becomes possible.
            </p>
            <p>
              Here&apos;s how the pieces fit together:
            </p>
            <p>
              <strong>Anat Baniel Method® NeuroMovement®</strong> provides the foundation —
              gentle, precise movement learning that taps into your brain&apos;s neuroplasticity.
              Instead of stretching tighter or strengthening weaker, we help your nervous system
              discover new options it didn&apos;t know it had.
            </p>
            <p>
              <strong>Transformational Movement Lessons (TML)</strong>, individual and group, are
              based on the work of Moshe Feldenkrais — helping you
              reduce unnecessary effort, expand your movement vocabulary, and find more ease in
              everything you do. The On-Demand TML Library of audio lessons lets you continue at home.
            </p>
            <p>
              <strong>Strengths-Based Coaching</strong> ensures that what you learn in movement
              extends into your life. When you know what&apos;s naturally strong in you —
              and how to build on it — change isn&apos;t just possible, it&apos;s sustainable.
            </p>
            <p>
              <strong>Mindful Reframing</strong> ties it all together. Inspired by the research of
              Harvard psychologist Ellen Langer, mindful reframing means actively noticing
              what&apos;s new, questioning the stories we tell about our limits, and staying open
              to possibility. It pairs naturally with NeuroMovement: when you stop assuming how
              things have to be, your brain has room to find new options. (Dr. Langer isn&apos;t
              affiliated with NeuroRefinement and doesn&apos;t endorse it; her research simply
              shapes how I coach.)
            </p>
            <p>
              <Link href="/research">See the research behind the method</Link>
            </p>
          </div>
        </div>
      </Section>


      {/* Training & Lineage */}
      <Section variant="light">
        <SectionHeader
          eyebrow="Training & Lineage"
          title="Trained by the Creator of the Method"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/images/bryan-with-anat-baniel.png"
                alt="Bryan Thunstrom with Anat Baniel, creator of the Anat Baniel Method"
                width={600}
                height={750}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
          <div>
            <div className="prose-nr">
              <p>
                I had the privilege of training directly under <strong>Anat Baniel</strong> —
                the creator of the Anat Baniel Method&reg; NeuroMovement&reg; and a former
                student of Dr. Moshe Feldenkrais himself. This direct lineage means the work
                I bring to every session carries the depth and precision of the method&apos;s
                original source.
              </p>
              <p>
                Anat&apos;s genius lies in translating cutting-edge neuroscience into practical,
                gentle movement that the brain can actually use. Her work with children with special
                needs and adults facing limitations has been discussed in peer-reviewed publications
                (see the <Link href="/research">Research page</Link>) and has inspired
                practitioners and families worldwide.
              </p>
              <p>
                Training with Anat wasn&apos;t just education — it was transformation. It
                changed how I understand the brain, movement, and what&apos;s possible when
                we stop forcing and start listening.
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="prose-nr">
              <h3 className="font-display text-2xl text-brand-900 mb-4">
                Certification &amp; Continuing Education
              </h3>
              <p>
                I completed the rigorous Anat Baniel Method Professional Training Program (540 hours)
                on May 8, 2011, and received my certification alongside fellow practitioners
                who share a commitment to this brain-based approach. The training included
                hundreds of hours of hands-on practice, anatomy study, and supervised practice
                sessions with both children and adults.
              </p>
              <p>
                I continue to deepen my practice through ongoing education, mentorship,
                and collaboration with the global ABM community.
              </p>
            </div>
          </div>
          <div>
            <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-lg">
              <Image
                src="/images/abm-graduation-ceremony.jpg"
                alt="Bryan Thunstrom at ABM NeuroMovement practitioner certification ceremony with Anat Baniel and Marcy Lindheimer"
                width={900}
                height={506}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
        <figure className="max-w-2xl mx-auto mt-12">
          <Image
            src="/images/abm-certificate.jpg"
            alt="Anat Baniel Method certificate stating that Bryan Thunstrom successfully completed the Anat Baniel Method Professional Training Program (540 hours), May 8, 2011, signed by Anat Baniel, Educational Director"
            width={1232}
            height={980}
            sizes="(min-width: 768px) 672px, 100vw"
            className="w-full h-auto rounded-2xl shadow-lg"
          />
          <ImageCaption as="figcaption">
            Anat Baniel Method Professional Training Program certificate, 540 hours, May 8, 2011.
          </ImageCaption>
        </figure>
      </Section>

      <ReviewsSection title="In Clients' Words" />

      {/* CTA */}
      <Section variant="warm">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl text-brand-900 mb-4">
            Ready to Start?
          </h2>
          <p className="text-lg text-brand-600 mb-8">
            Take the 3-minute questionnaire for a personalized starting point, or book a
            session directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/start-here" size="lg">
              Start Here <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Get in Touch
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
