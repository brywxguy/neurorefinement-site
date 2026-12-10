import Link from 'next/link'
import { Fragment, ReactNode } from 'react'

// Renders the markdown-lite body format documented in src/lib/articles.ts.
function inline(text: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const key = `${keyPrefix}-${i++}`
    if (m[1]) {
      const href = m[2]
      parts.push(
        href.startsWith('/') ? (
          <Link key={key} href={href}>{m[1]}</Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer">{m[1]}</a>
        )
      )
    } else if (m[3]) {
      parts.push(<strong key={key}>{m[3]}</strong>)
    } else if (m[4]) {
      parts.push(<em key={key}>{m[4]}</em>)
    }
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export function ArticleBody({ body }: { body: string }) {
  const blocks = body.trim().split(/\n\s*\n/)
  return (
    <div className="prose-nr">
      {blocks.map((block, b) => {
        const lines = block.split('\n')
        if (block.startsWith('## ')) return <h2 key={b}>{inline(block.slice(3), `h${b}`)}</h2>
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={b}>
              {lines.map((l, i) => (
                <li key={i}>{inline(l.slice(2), `l${b}-${i}`)}</li>
              ))}
            </ul>
          )
        }
        return (
          <p key={b}>
            {lines.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && ' '}
                {inline(l, `p${b}-${i}`)}
              </Fragment>
            ))}
          </p>
        )
      })}
    </div>
  )
}
