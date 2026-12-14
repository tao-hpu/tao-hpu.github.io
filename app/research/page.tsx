import type { Metadata } from 'next'
import PublicationsJsonLd from '@/components/PublicationsJsonLd'
import SectionHeader from '@/components/SectionHeader'
import { SITE_URL } from '@/lib/site'
import PublicationList from './PublicationList'
import { academicService } from './publications'

const RESEARCH_DESCRIPTION =
  'Papers by Tao An: an EACL 2027 main-conference paper on verbatim versus extracted LLM memory, two TMLR 2026 papers, a survey on intervention timing for always-on assistants and a study of consensus density and output dispersion in aligned LLMs, an HHAI 2026 paper on AI as equalizer or amplifier, and preprints on metascience and interpretability.'

export const metadata: Metadata = {
  title: 'Research',
  description: RESEARCH_DESCRIPTION,
  alternates: { canonical: '/research' },
  openGraph: {
    title: 'Research · Tao An',
    description: RESEARCH_DESCRIPTION,
    type: 'website',
    url: `${SITE_URL}/research`,
  },
}

export default function ResearchPage() {
  return (
    <div className="subpage research-page">
      <main className="page-research" id="main">
        <SectionHeader
          title="Research"
          links={[
            { href: '#publications', label: 'Publications & patents' },
            { href: '#service', label: 'Academic service' },
          ]}
        >
          I study how language models store and retrieve information, and when an AI
          assistant should intervene.
        </SectionHeader>

        <section className="publications-section" id="publications">
          <h2 className="section-title-small">Publications &amp; patents</h2>
          <PublicationList />
        </section>

        <section className="publications-section" id="service">
          <h2 className="section-title-small">Academic service</h2>
          <div className="publication-simple-list">
            {academicService.map((s) => (
              <div className="publication-simple-item" key={s.id}>
                <div className="publication-simple-meta">
                  {s.badges.map((b) => (
                    <span
                      key={b.label}
                      className={`venue-badge${b.secondary ? ' venue-badge-secondary' : ''}`}
                    >
                      {b.label}
                    </span>
                  ))}
                  <span className="venue-year">{s.year}</span>
                </div>
                <div className="publication-simple-body">
                  <span className="publication-simple-title">{s.title}</span>
                  <p className="publication-simple-tldr">{s.tldr}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <PublicationsJsonLd />
    </div>
  )
}
