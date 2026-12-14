import type { Metadata } from 'next'
import SectionHeader from '@/components/SectionHeader'
import { articles } from './registry'
import SelectedNotes from './selected-notes'
import styles from './index.module.css'

export const metadata: Metadata = {
  title: 'Articles',
  alternates: { canonical: '/articles' },
  description:
    'Research notes by Tao An: ideas behind the papers, worked examples, and interactive explanations.',
}

function formatDate(iso: string): string {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export default function ArticlesPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="subpage articles-page">
      <main className="page-articles" id="main">
        <SectionHeader title="Articles" links={[{ href: '#articles', label: 'All notes' }]}>
          I use worked examples and interactive figures to explain my{' '}
          <a href="/research">research</a> and where the evidence runs out.
        </SectionHeader>

        <SelectedNotes />

        <section className={`section-shell ${styles.archive}`} id="articles">
          <h2>All notes <span>{sorted.length}</span></h2>
          <ol>
            {sorted.map((a) => (
              <li key={a.slug}>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
                <div>
                  <h3><a href={`/articles/${a.slug}`}>{a.title}</a></h3>
                  <p>{a.description}</p>
                </div>
                {a.tags?.length ? <span>{a.tags.join(' · ')}</span> : null}
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  )
}
