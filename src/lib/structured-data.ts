import { siteConfig } from '@/lib/config'

/**
 * HealthAndBeautyBusiness (a LocalBusiness subtype). City-level address only: never add
 * streetAddress or geo coordinates, because the studio is a private home.
 * No aggregateRating: Google ignores self-serving review markup.
 */
export function localBusinessJsonLd() {
  const { location, contact, social } = siteConfig
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    '@id': `${siteConfig.url}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/bryan-headshot.jpg`,
    logo: `${siteConfig.url}/icon-512.png`,
    telephone: contact.phoneE164,
    email: contact.email,
    hasMap: location.googleBusinessProfile,
    sameAs: [location.googleBusinessProfile, social.x, social.instagram, social.facebook, social.youtube, social.substack].filter(Boolean),
    address: {
      '@type': 'PostalAddress',
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.postalCode,
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '14:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Carlsbad' },
      { '@type': 'City', name: 'San Diego' },
      { '@type': 'AdministrativeArea', name: 'North County San Diego' },
      { '@type': 'AdministrativeArea', name: 'San Diego County' },
    ],
    knowsAbout: ['Anat Baniel Method NeuroMovement', 'Work of Moshe Feldenkrais', 'Functional Synthesis', 'Movement learning'],
    priceRange: '$$',
    founder: {
      '@type': 'Person',
      name: siteConfig.owner,
    },
  }
}
