'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, CalendarCheck } from 'lucide-react'
import { booking, siteConfig } from '@/lib/config'

const HIDDEN_ON = ['/admin', '/book', '/intake']

/** Sticky Call / Book bar on small screens, so the phone number and booking are always one tap away. */
export function MobileActionBar() {
  const pathname = usePathname() || '/'
  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null

  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-brand-100 bg-sand-50/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-2 gap-2 px-4 py-2.5">
        <a
          href={`tel:${siteConfig.contact.phoneE164}`}
          className="flex items-center justify-center gap-2 rounded-full border-2 border-brand-500 py-2.5 text-sm font-medium text-brand-700"
        >
          <Phone className="w-4 h-4" aria-hidden="true" /> Call
          <span className="sr-only"> {siteConfig.contact.phone}</span>
        </a>
        <Link
          href="/functional-synthesis#booking"
          className="flex items-center justify-center gap-2 rounded-full bg-brand-500 py-2.5 text-sm font-medium text-white"
        >
          <CalendarCheck className="w-4 h-4" aria-hidden="true" /> Book {booking.events.freeCall.label}
        </Link>
      </div>
    </div>
  )
}
