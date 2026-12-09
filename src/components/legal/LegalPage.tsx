import { ReactNode } from 'react'
import { Section } from '@/components/ui'
import { LEGAL_ENTITY, LEGAL_LAST_UPDATED } from '@/lib/legal'

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Section className="pt-12 md:pt-16">
      <div className="container-narrow">
        <h1 className="font-display text-4xl text-brand-900 mb-3">{title}</h1>
        <p className="text-sm text-brand-600 mb-8">Last updated: {LEGAL_LAST_UPDATED}</p>
        <div className="prose-nr">
          <p>{LEGAL_ENTITY}</p>
          {children}
        </div>
      </div>
    </Section>
  )
}
