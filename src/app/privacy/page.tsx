import { Metadata } from 'next'
import { siteConfig } from '@/lib/config'
import { LegalPage } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('/privacy', {
  title: 'Privacy Policy',
  description: 'How NeuroRefinement collects, uses and protects your personal and health information. We do not sell your information.',
})

// Adapted from Bryan's Health Information Privacy Notice (rev. 5, Mar 2026) for the website.
export default function PrivacyPage() {
  const email = siteConfig.contact.email
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains how we collect, use, and protect your personal and health
        information when you visit neurorefinement.com, book with us, or work with us.
      </p>

      <h2>Our Commitment to Your Privacy</h2>
      <p>
        NeuroRefinement takes the privacy and security of your personal and health information
        seriously. Although we are not a healthcare provider subject to HIPAA, we voluntarily adopt
        privacy practices that reflect the spirit of health information protection.
      </p>

      <h2>What Information We Collect</h2>
      <h3>Forms on this website</h3>
      <p>
        When you use our contact form, the Start Here questionnaire, the free lesson signup, or a
        waitlist or &ldquo;get notified&rdquo; form, we collect what you enter: for example your name,
        email, phone number (optional), who the lessons are for, your main concern or goal, how you
        heard about us, your message, and whether you agreed to follow-up emails or texts. To limit
        spam, we also store a one-way scrambled (hashed) version of your IP address and your browser
        type.
      </p>
      <h3>Bookings through Cal.com</h3>
      <p>
        When you book a Free Intro Call or lesson, Cal.com collects your name, email, the time you
        choose, and any answers you give to booking questions. Free Intro Calls take place on Zoom.
      </p>
      <h3>Intake answers</h3>
      <p>
        Before your first session we ask you to complete an Intake Form. It may include personal
        information (name, address, phone number, email, date of birth, emergency contact, and
        occupation) and health information (health history, current medical conditions,
        medications, surgical history, pain descriptions, and goals). During our work together we
        may also keep movement assessments, session notes, and progress observations.
      </p>
      <h3>Email</h3>
      <p>We keep the emails you send us and our replies.</p>
      <h3>Payment</h3>
      <p>
        {siteConfig.payment.note} This website does not collect or store payment card numbers, bank
        account details, or other financial data.
      </p>

      <h2>How We Use Your Information</h2>
      <ol>
        <li>To provide and customize your NeuroRefinement sessions, lessons, and coaching.</li>
        <li>To track your progress and adjust our approach to your needs.</li>
        <li>To communicate with you about appointments, services, and your requests.</li>
        <li>To send educational content or news, such as when classes or lessons open, only if you asked for it.</li>
        <li>To improve our services and website.</li>
      </ol>
      <p>
        <strong>We do not sell, rent, or share your personal or health information with third parties for marketing purposes. Ever.</strong>
      </p>

      <h2>Service Providers</h2>
      <p>
        Access to your information is limited to Bryan Thunstrom (practitioner and sole proprietor),
        the service providers below that help run the website and scheduling, and anyone you
        authorize in writing (for example, your healthcare provider). Each provider operates under
        its own privacy policy and data protection terms.
      </p>
      <ul>
        <li><strong>Supabase</strong>: stores website form submissions and intake answers.</li>
        <li><strong>Cal.com</strong>: scheduling and booking.</li>
        <li><strong>Resend</strong>: sends Bryan an email when you submit a form. Intake answers are not copied into these emails.</li>
        <li><strong>Vercel</strong>: hosts this website. Like any web host, it processes technical data such as IP addresses to deliver and protect the site.</li>
      </ul>

      <h2>Cookies and Analytics</h2>
      <p>
        This website does not use advertising or tracking cookies. If website analytics are turned
        on, we use Plausible Analytics, a privacy-focused provider that does not use cookies or
        collect personally identifiable information. A sign-in cookie is used only for Bryan&apos;s
        private admin area. The booking calendar on our booking pages is provided by Cal.com and may
        set its own cookies; see Cal.com&apos;s privacy policy. Website fonts are loaded from Google
        Fonts, which receives your IP address when fonts load.
      </p>

      <h2>How We Protect Your Information</h2>
      <ol>
        <li>Encrypted data storage and transmission (SSL/TLS).</li>
        <li>Secure, password-protected access to client records.</li>
        <li>Physical forms (if used) stored in a locked location.</li>
        <li>Regular review of security practices.</li>
        <li>Limiting data access to authorized personnel only.</li>
      </ol>

      <h2>When We May Disclose Your Information</h2>
      <p>We will not disclose your information without your written consent, except:</p>
      <ol>
        <li>When required by law (for example, a court order or subpoena).</li>
        <li>When necessary to prevent imminent harm to you or others.</li>
        <li>When required for mandatory reporting obligations under California law (for example, child abuse or elder abuse).</li>
        <li>In aggregate, de-identified form for research or educational purposes.</li>
      </ol>

      <h2>Your Rights (California Residents)</h2>
      <ol>
        <li><strong>Access</strong> your personal and health information.</li>
        <li><strong>Correct</strong> inaccurate information.</li>
        <li><strong>Request deletion</strong>, subject to legal retention requirements.</li>
        <li><strong>Opt out</strong> of marketing communications at any time.</li>
        <li><strong>Revoke consent</strong> for photo or video use.</li>
        <li><strong>Request a copy</strong> of your records in a portable format.</li>
        <li><strong>File a complaint</strong> if you believe your privacy has been violated.</li>
      </ol>
      <p>
        Email <a href={`mailto:${email}`}>{email}</a> to exercise these rights.
      </p>

      <h2>Data Retention</h2>
      <p>
        We retain information for as long as you are an active client and for{' '}
        <strong>seven (7) years</strong> after your last service, per standard business
        record-keeping. Records are then securely destroyed or de-identified.
      </p>

      <h2>Minors</h2>
      <p>
        Services for clients under 18 require parental or guardian consent. A parent or guardian
        completes the Intake Form and Client Agreement on behalf of the minor.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this policy from time to time. Material changes will be communicated by email
        or posted on this page.
      </p>

      <h2>Contact</h2>
      <p>
        Bryan Thunstrom · NeuroRefinement · {siteConfig.location.city}, {siteConfig.location.state}
        <br />
        <a href={`mailto:${email}`}>{email}</a>
      </p>
    </LegalPage>
  )
}
