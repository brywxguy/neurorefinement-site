import { Metadata } from 'next'
import { siteConfig } from '@/lib/config'
import { CANCELLATION_POLICY } from '@/lib/legal'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('/refund-policy', {
  title: 'Refund & Cancellation Policy',
  description: 'NeuroRefinement cancellation and refund policy: free changes 24+ hours ahead, 50% fee under 24 hours, full fee for no-shows.',
})

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund & Cancellation Policy">
      <h2>1:1 Lessons &amp; Coaching</h2>
      <ul>
        {CANCELLATION_POLICY.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p>
        Sessions are booked through Cal.com; use the link in your confirmation email to cancel or
        reschedule, or contact us. Session packs are non-refundable but transferable to another
        person with notice.
      </p>

      <h2>Digital Products (Audio Lessons &amp; Bundles)</h2>
      <p>
        Due to the digital nature of our audio lessons, all sales are final once the content has
        been accessed or downloaded. If you experience technical issues preventing access, please
        contact us within 7 days of purchase and we&apos;ll work to resolve the issue or provide a refund.
      </p>

      <h2>Group Classes</h2>
      <p>
        Drop-in class fees are non-refundable. 6-week series registrations may be refunded if
        cancelled before the first class. Monthly pass subscriptions may be cancelled at any time;
        no refund for the current billing period.
      </p>

      <h2>Membership</h2>
      <p>
        Membership subscriptions may be cancelled at any time. Cancellation takes effect at the end
        of the current billing period. No pro-rated refunds for partial months.
      </p>

      <h2>How to Request a Refund</h2>
      <p>
        Contact us at {siteConfig.contact.email} with your name, email, and purchase details. We aim
        to respond within 2 business days.
      </p>
    </LegalPage>
  )
}
