import Link from 'next/link'
import { freeLesson, siteConfig } from '@/lib/config'
import { localBusinessJsonLd } from '@/lib/structured-data'
import { FELDENKRAIS_MARKS_NOTICE, TRADEMARK_NOTICE } from '@/lib/legal'
import { GOOGLE_LEAVE_REVIEW_URL } from '@/lib/testimonials'
import { Logo } from '@/components/ui/Logo'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-900 text-brand-100 relative grain">
      <div className="container-wide section-padding relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo size="sm" variant="light" />
            </Link>
            <p className="text-sm text-brand-300 leading-relaxed mb-4">
              {siteConfig.tagline}
            </p>
            <p className="text-sm text-brand-300 leading-relaxed mb-4">
              {siteConfig.location.city}, {siteConfig.location.state}
              <br />
              {siteConfig.hours.daysShort} {siteConfig.hours.time}
            </p>
            <div className="text-sm space-y-2.5">
              <a href={`tel:${siteConfig.contact.phoneE164}`} className="block text-brand-300 hover:text-white transition-colors">
                {siteConfig.contact.phone}
              </a>
              <a
                href={siteConfig.location.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-brand-300 hover:text-white transition-colors"
              >
                Find us on Google
              </a>
              <a
                href={siteConfig.location.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-brand-300 hover:text-white transition-colors"
              >
                Read our Google reviews
              </a>
              <a
                href={GOOGLE_LEAVE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-brand-300 hover:text-white transition-colors"
              >
                Leave a Google review
              </a>
            </div>
            <SocialLinks />
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-white text-lg mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/functional-synthesis" className="text-brand-300 hover:text-white transition-colors">Functional Synthesis</Link></li>
              <li><Link href="/coaching" className="text-brand-300 hover:text-white transition-colors">Coaching</Link></li>
              <li><Link href="/classes" className="text-brand-300 hover:text-white transition-colors">Live TML Lessons</Link></li>
              <li><Link href="/lessons" className="text-brand-300 hover:text-white transition-colors">On-Demand TML Library</Link></li>
              <li><Link href="/bundles" className="text-brand-300 hover:text-white transition-colors">Bundles &amp; Packs</Link></li>
              <li><Link href="/membership" className="text-brand-300 hover:text-white transition-colors">Membership</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-display text-white text-lg mb-4">Resources</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="text-brand-300 hover:text-white transition-colors">About Bryan</Link></li>
              <li><Link href="/blog" className="text-brand-300 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/research" className="text-brand-300 hover:text-white transition-colors">Research & Evidence</Link></li>
              <li><Link href="/faq" className="text-brand-300 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/start-here" className="text-brand-300 hover:text-white transition-colors">Start Here</Link></li>
              <li><Link href="/contact" className="text-brand-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-white text-lg mb-4">Stay Connected</h3>
            <p className="text-sm text-brand-300 mb-4">
              Try the free lesson, {freeLesson.title} (free with your email), and hear when new
              lessons and classes open.
            </p>
            <div className="flex flex-col items-start gap-3 text-sm">
              <Link
                href={freeLesson.href}
                className="inline-flex px-4 py-2.5 bg-brand-500 text-white font-medium rounded-lg hover:bg-brand-400 transition-colors"
              >
                Get the {freeLesson.label}
              </Link>
              <Link href="/classes#notify" className="text-brand-300 hover:text-white transition-colors underline underline-offset-2">
                Get notified about classes
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-300">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-brand-300">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
        </div>
        <p className="mt-6 text-xs text-brand-300 leading-relaxed text-center md:text-left">
          {TRADEMARK_NOTICE} {FELDENKRAIS_MARKS_NOTICE} {siteConfig.name} provides educational wellness services, not medical treatment.
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
      />
    </footer>
  )
}
