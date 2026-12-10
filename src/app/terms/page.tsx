import { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/config'
import { CANCELLATION_POLICY, TRADEMARK_NOTICE } from '@/lib/legal'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('/terms', {
  title: 'Terms of Service',
  description: 'Terms for using the NeuroRefinement website and services, including booking through Cal.com and the 24-hour cancellation policy.',
})

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>By using NeuroRefinement&apos;s website and services, you agree to these terms. Please read them carefully.</p>

      <h2>Services</h2>
      <p>
        NeuroRefinement provides educational wellness services, including movement sessions,
        coaching, group classes, and audio lessons. These are not medical services and are not a
        substitute for medical care. See our <Link href="/disclaimer">Disclaimer</Link> for full details.
      </p>

      <h2>Booking</h2>
      <p>
        Sessions and Free Intro Calls are scheduled through Cal.com. Free Intro Calls take place on
        Zoom. You can also contact us to request a time.
      </p>

      <h2>Payment</h2>
      <p>{siteConfig.payment.note}</p>

      <h2>Cancellations and Rescheduling</h2>
      <ul>
        {CANCELLATION_POLICY.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p>
        To cancel or reschedule, use the link in your Cal.com confirmation email or contact us at{' '}
        {siteConfig.contact.email} or {siteConfig.contact.phone}. See our{' '}
        <Link href="/refund-policy">Refund Policy</Link> for packs, classes, and digital products.
      </p>

      <h2>Your Health and Participation</h2>
      <p>
        You participate at your own risk and should consult your healthcare provider before
        beginning any movement program. Let Bryan know about any medical conditions, injuries, or
        changes in your health, and stop any movement that doesn&apos;t feel right.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        All content on this website — including audio lessons, articles, and written materials — is
        the property of NeuroRefinement and may not be reproduced without permission. Digital
        lessons are licensed for personal use only.
      </p>

      <h2>Trademarks</h2>
      <p>{TRADEMARK_NOTICE}</p>

      <h2>Limitation of Liability</h2>
      <p>
        NeuroRefinement is not liable for any injury, loss, or damage arising from the use of our
        services. You participate at your own risk and should consult with your healthcare provider
        before beginning any movement program.
      </p>

      <h2>Contact</h2>
      <p>Questions about these terms? Contact us at {siteConfig.contact.email}.</p>
    </LegalPage>
  )
}
