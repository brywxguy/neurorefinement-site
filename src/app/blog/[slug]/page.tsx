import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock } from 'lucide-react'
import { Button, Section } from '@/components/ui'
import { ArticleBody } from '@/components/blog/ArticleBody'
import { ARTICLE_AUTHOR, articles, getArticle, readingMinutes } from '@/lib/articles'
import { freeLesson, siteConfig } from '@/lib/config'
import { pageMetadata } from '@/lib/metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug)
  if (!article) return {}
  return pageMetadata(`/blog/${article.slug}`, {
    title: article.title,
    description: article.description,
    authors: [{ name: ARTICLE_AUTHOR }],
  })
}

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug)
  if (!article) notFound()

  const url = `${siteConfig.url}/blog/${article.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    author: { '@type': 'Person', name: ARTICLE_AUTHOR, url: `${siteConfig.url}/about` },
    publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    ...(article.references?.length ? { citation: article.references.map((r) => r.url ?? r.text) } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Section className="pt-12 md:pt-16">
        <article className="container-narrow">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-ocean-600 hover:text-ocean-700 mb-6">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All articles
          </Link>
          <span className="block text-sm font-medium text-brand-500 uppercase tracking-wider mb-3">{article.category}</span>
          <h1 className="font-display text-4xl md:text-5xl text-brand-900 mb-4">{article.title}</h1>
          <p className="text-sm text-brand-600 mb-10 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>By <Link href="/about" className="text-ocean-600 hover:text-ocean-700">{ARTICLE_AUTHOR}</Link></span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden="true">&middot;</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" aria-hidden="true" /> {readingMinutes(article.body)} min read</span>
          </p>

          <ArticleBody body={article.body} />

          {article.references && article.references.length > 0 && (
            <section className="mt-12 border-t border-brand-100 pt-8">
              <h2 className="font-display text-xl text-brand-900 mb-4">References</h2>
              <ol className="list-decimal pl-5 space-y-3 text-sm text-brand-700">
                {article.references.map((r) => (
                  <li key={r.text}>
                    {r.text}
                    {r.url && (
                      <>
                        {' '}
                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-ocean-600 hover:text-ocean-700 underline underline-offset-2">
                          View source
                        </a>
                      </>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <aside className="mt-12 rounded-2xl bg-sand-100 p-6 md:p-8">
            <h2 className="font-display text-2xl text-brand-900 mb-3">Try it for yourself</h2>
            <p className="text-brand-700 mb-6">
              Start with the free audio lesson, take the three-minute questionnaire, or book a free intro call.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button href={freeLesson.href}>Get the {freeLesson.label}</Button>
              <Button href="/start-here" variant="outline">Take the Quiz</Button>
              <Button href="/functional-synthesis#booking" variant="ghost">Book a Free Intro Call</Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {article.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="text-ocean-600 hover:text-ocean-700 underline underline-offset-2">{r.label}</Link>
                </li>
              ))}
            </ul>
          </aside>

          <p className="mt-10 text-xs text-brand-600 leading-relaxed">
            This article is educational and is not medical advice. NeuroRefinement provides educational
            wellness services, not medical treatment, and is not a substitute for medical care. Please consult
            your healthcare provider about any medical questions. Individual experiences vary.
          </p>
        </article>
      </Section>
    </>
  )
}
