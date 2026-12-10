import { Metadata } from 'next'
import { siteConfig } from '@/lib/config'
import { FELDENKRAIS_MARKS_NOTICE, TRADEMARK_NOTICE } from '@/lib/legal'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('/disclaimer', {
  title: 'Disclaimer',
  description: 'NeuroRefinement provides educational wellness services, not medical treatment, and is not a substitute for medical care.',
})

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer">
      <h2>Educational Wellness Services</h2>
      <p>
        NeuroRefinement provides educational wellness services — not medical treatment,
        diagnosis, or therapy. All sessions, classes, audio lessons, and coaching services
        are designed to help you explore movement, awareness, and function through
        neuroplasticity-based learning. They are not a substitute for medical care.
      </p>

      <h2>Not Medical Advice</h2>
      <p>
        Nothing on this website or in our services should be construed as medical advice,
        diagnosis, or treatment. The information provided is for general educational and
        informational purposes only.
      </p>
      <p>
        If you have a medical condition, recent injury, chronic pain, or are pregnant,
        please consult your healthcare provider before beginning any movement program,
        including NeuroRefinement lessons and sessions.
      </p>

      <h2>Consult Your Healthcare Provider</h2>
      <p>
        Always seek the advice of your physician or other qualified health provider with
        any questions you may have regarding a medical condition. Never disregard
        professional medical advice or delay in seeking it because of something you have
        read on this website or experienced in our services.
      </p>

      <h2>Individual Results</h2>
      <p>
        Individual results vary. We do not guarantee specific outcomes from our services.
        Testimonials and reviews on this website represent individual experiences
        and should not be interpreted as typical results.
      </p>

      <h2>Movement Safety</h2>
      <p>
        If any movement during a session, class, or audio lesson causes pain or
        discomfort, please stop immediately and consult with your healthcare provider.
        You are responsible for listening to your body and modifying or stopping any
        movement that does not feel right.
      </p>

      <h2>Trademarks</h2>
      <p>{TRADEMARK_NOTICE}</p>
      <p>{FELDENKRAIS_MARKS_NOTICE}</p>
      <p>
        References to Moshe Feldenkrais on this website are descriptive: NeuroRefinement&apos;s
        lessons are based on the work of Moshe Feldenkrais and the Anat Baniel Method®
        NeuroMovement®.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about this disclaimer or our services, please contact us
        at {siteConfig.contact.email}.
      </p>
    </LegalPage>
  )
}
