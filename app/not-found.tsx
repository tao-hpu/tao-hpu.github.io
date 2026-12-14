import type { Metadata } from 'next'
import SectionHeader from '@/components/SectionHeader'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <SectionHeader title="404">
        This page couldn’t be found. Browse the <a href="/research">research papers</a>
        {' '}or <a href="/articles">interactive notes</a>, or return to the{' '}
        <a href="/">homepage</a>.
      </SectionHeader>
    </main>
  )
}
