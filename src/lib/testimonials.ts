// ============================================================
// TESTIMONIALS — single source for every review shown on the site.
// To add one, append an entry below; every Reviews section picks it up.
// Rules: real public reviews only, approved by Bryan, quoted verbatim (typos included).
// `excerpt` is optional: a shorter card version made only of the review's own words,
// with … where text is left out. The full `quote` is always one click away.
// ============================================================

export type Testimonial = {
  name: string
  /** Shown under the name, e.g. "Google review". */
  source: string
  rating?: number
  /** Optional context line approved by Bryan. */
  subtitle?: string
  excerpt?: string
  quote: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Terri W.',
    source: 'Google review',
    rating: 5,
    excerpt:
      'I experienced a fall which did significant damage to my shoulder. … I was skeptical at first, but willing to try anything … No lie… after 3 sessions, my reach improved by 4 inches and I experienced no pain.',
    quote:
      'I experienced a fall which did significant damage to my shoulder. My last 5 months of physical therapy with my medical provider produced ZERO improvement in my ability to reach my hand & arm above my head. Bryan offered to work with me to see if we could possibly make ANY improvements and do it PAIN FREE. Needless to say, I was skeptical at first, but willing to try anything to see any sign of improvement with regards to pain & flexibility. No lie… after 3 sessions, my reach improved by 4 inches and I experienced no pain. I\'m looking forward to continued improvement with my sessions with Bryan.',
  },
  {
    name: 'Kelly B.',
    source: 'Google review',
    rating: 5,
    excerpt:
      'Bryan is an amazing practitioner. He not only knows this information, but he has lived it. … I highly recommend this form of movement and learning …',
    quote:
      'Bryan is an amazing practitioner. He not only knows this information, but he has lived it. Thru years of doing his own work for recovery, and education, he has such knowledge and wisdom, but cares deeply about each persons recovery. He is a gift. So grateful to have worked with him. I highly recommend this form of movement and learning as it has helped my recovery from chronic pain. Thanks Bryan.',
  },
  {
    name: 'Miley T.',
    source: 'Google review',
    rating: 5,
    subtitle: 'Division I volleyball athlete',
    excerpt:
      'I had such a great experience with Functional Synthesis! … I loved how the session helped me slow down, tune into my body, and focus on releasing tension rather than just pushing through it.',
    quote:
      'I had such a great experience with Functional Synthesis! After sustaining an abdominal injury playing volleyball, I was struggling with tension in the area. Bryan helped me bring more awareness, mindfulness, and relaxation to the muscles, which made a real difference in how I felt. I loved how the session helped me slow down, tune into my body, and focus on releasing tension rather than just pushing through it. I\'m so grateful for his help and would definitely recommend working with him to anyone looking to improve their mind-body connection and find more relaxation and awareness in their body!',
  },
]

// Verified by Bryan: opens Google's "write a review" box for the NeuroRefinement listing.
export const GOOGLE_LEAVE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJG9lC36VxUE8RWs6GdC9tPWA'

export const resultsDisclaimer = 'Individual results vary. NeuroRefinement is educational wellness, not medical treatment.'
