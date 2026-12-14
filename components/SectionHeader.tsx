import type { ReactNode } from 'react'

type Props = {
  title: string
  children: ReactNode
  links?: { href: string; label: string }[]
}

export default function SectionHeader({ title, children, links = [] }: Props) {
  const [first, ...rest] = title.split(' ')

  return (
    <header className="section-header section-shell">
      <h1>
        <span className="underline">{first}</span>{rest.length > 0 && ' ' + rest.join(' ')}.
      </h1>
      <div>
        <p className="section-intro">{children}</p>
        {links.length > 0 && (
          <nav className="section-jump-links" aria-label="On this page">
            {links.map(({ href, label }) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
