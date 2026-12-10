import { siteConfig } from '@/lib/config'

// Set this to the date the legal-pages PR merges (and whenever the legal text changes).
export const LEGAL_LAST_UPDATED = 'December 9, 2026'

export const LEGAL_ENTITY = `${siteConfig.name} is operated by ${siteConfig.owner}, a sole proprietor, ${siteConfig.location.city}, California.`

// Feldenkrais references stay descriptive ("based on the work of Moshe Feldenkrais").
// Never describe Bryan as a Feldenkrais practitioner or Guild Certified.
export const TRADEMARK_MARKS =
  'Anat Baniel Method®, NeuroMovement®, ABM®, Feldenkrais®, Feldenkrais Method®, Awareness Through Movement® and Functional Integration®'

export const TRADEMARK_NOTICE = `${siteConfig.owner} is a certified Anat Baniel Method® NeuroMovement® practitioner. ${TRADEMARK_MARKS} are trademarks of their respective owners. ${siteConfig.name} is independent and not endorsed by them.`

export const FELDENKRAIS_MARKS_NOTICE =
  'Feldenkrais®, Feldenkrais Method®, Functional Integration® and Awareness Through Movement® are service marks of the Feldenkrais Guild® of North America. NeuroRefinement is not affiliated with the Guild.'

export const CANCELLATION_POLICY = [
  'Cancellations or reschedules made 24 or more hours before your session are free.',
  'Cancellations or reschedules made less than 24 hours before your session are charged 50% of the session fee.',
  'A no-show is charged the full session fee.',
  'Fees may be waived for illness or emergencies at Bryan’s discretion.',
] as const
