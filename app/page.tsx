import type { Metadata } from 'next'
import HeroIndex from '@/components/HeroIndex'
import HeroTitle from '@/components/HeroTitle'
import MemoryComparison from '@/components/MemoryComparison'
import { SITE_DESCRIPTION, SITE_EMAIL, SITE_TAGLINE, SITE_URL } from '@/lib/site'
import { getArticle } from './articles/registry'

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Tao An',
    description: SITE_TAGLINE,
    url: SITE_URL,
  },
}

export default function Home() {
  const note = getArticle('verbatim-memory')

  return (
    <div className="home-page">
      <main id="main">
        <section className="hero">
          <div className="hero-content">
            <div className="hero-author">
              <img src="/images/avatar-400.jpg" alt="" width={50} height={50} />
              <div>
                <strong>Tao An</strong>
                <span>AI researcher and founder of FIM Labs</span>
              </div>
            </div>
            <HeroTitle />
            <p className="hero-description">
              My research on memory and retrieval draws on AI systems I’ve built for legal
              and healthcare teams.
            </p>
            <p className="hero-links">
              <a href="#explore">Compare results <span aria-hidden="true">↓</span></a>
              <a href="#about">About me</a>
              <a href={`mailto:${SITE_EMAIL}`}>Email</a>
            </p>
          </div>
          <HeroIndex />
        </section>

        <article className="memory-feature" id="explore" aria-labelledby="note-title">
          <div>
            <p className="memory-feature-label">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                aria-hidden="true"
              >
                <path d="M2 7h5m5 0h10M2 17h11m5 0h4" />
                <circle cx="9.5" cy="7" r="2.5" />
                <circle cx="15.5" cy="17" r="2.5" />
              </svg>
              Interactive note
            </p>
            <h2 id="note-title">{note.title}</h2>
            <p className="memory-feature-copy">
              I kept the questions and the model fixed, then swapped the original conversation
              excerpts for a graph of extracted facts.
            </p>
            <a href={`/articles/${note.slug}`}>
              Read the full note <span aria-hidden="true">→</span>
            </a>
          </div>
          <MemoryComparison />
        </article>

        <section className="about-section" id="about">
          <div className="about-container">
            <h2 className="section-title">About Tao An</h2>
            <div className="about-content">
              <p className="about-text">
                I founded{' '}
                <a href="https://fim.ai" target="_blank" rel="noopener noreferrer">
                  <strong>FIM Labs Pte Ltd</strong>
                </a>{' '}
                (Singapore · Beijing), where I build{' '}
                <a href="https://github.com/fim-ai/fim-one" target="_blank" rel="noopener noreferrer">
                  <strong>FIM One</strong>
                </a>
                , a source-available agent platform that connects agents to the enterprise systems
                a company already runs. I work across research and delivery, from agent memory
                to production AI for government and enterprise clients.
              </p>
              <p className="about-text">
                I earned an MS in Artificial Intelligence at Hawaii Pacific University in 2026
                and was admitted to the Doctor of Artificial Intelligence program at Golden Gate
                University starting in January 2027. I’ve spent a decade in tech, working in AI since 2021.
                My research interests include memory architectures, knowledge graphs, and
                intervention timing for always-on assistants.
              </p>
              <p className="hero-links">
                <a href="/articles">All notes</a>
                <a href="/building">Building</a>
                <a href="/opensource">Open source</a>
              </p>
            </div>
          </div>
        </section>

        {/* News */}
        <section className="news-section" id="news">
          <div className="news-container">
            <header className="news-header">
              <h2 className="section-title">News</h2>
              <p>Recent research, writing, and work in the open.</p>
            </header>
            <div className="news-list">
              <div className="news-item">
                <time className="news-date" dateTime="2026-12">2026.12</time>
                <p className="news-body">
                  <span className="news-dot news-dot-research"></span>
                  <a href="/images/posters/novelty-audit-neurips2026.jpg" target="_blank" rel="noopener noreferrer">
                    Poster
                  </a>{' '}
                  for Recombination or Discovery? at the <strong>NeurIPS&nbsp;2026 Workshop on AI for
                  Meta-Science</strong> (Paris, 13 December; non-archival).
                </p>
              </div>
              <div className="news-item">
                <time className="news-date" dateTime="2026-11">2026.11</time>
                <p className="news-body">
                  <span className="news-dot news-dot-research"></span>
                  <a href="https://arxiv.org/abs/2601.00821" target="_blank" rel="noopener noreferrer">
                    Fidelity Before Structure
                  </a>{' '}
                  accepted to the <strong>EACL&nbsp;2027</strong> main conference (Athens, March 2027).
                </p>
              </div>
              <div className="news-item">
                <time className="news-date" dateTime="2026-10">2026.10</time>
                <p className="news-body">
                  <span className="news-dot news-dot-research"></span>
                  <a href="https://openreview.net/forum?id=6ukieTMBcG" target="_blank" rel="noopener noreferrer">
                    Consensus Density Predicts Output Dispersion in Aligned LLMs
                  </a>{' '}
                  (with Shuai Feng) published in <strong>TMLR</strong>, with a{' '}
                  <a href="https://www.youtube.com/watch?v=4_Gzy4mbSQQ" target="_blank" rel="noopener noreferrer">
                    five-minute video summary
                  </a>{' '}
                  and an <a href="/articles/consensus-dispersion">interactive note</a>.
                </p>
              </div>
              <div className="news-item">
                <time className="news-date" dateTime="2026-09">2026.09</time>
                <p className="news-body">
                  <span className="news-dot news-dot-research"></span>
                  <a href="https://doi.org/10.5281/zenodo.21696223" target="_blank" rel="noopener noreferrer">
                    Recombination or Discovery?
                  </a>{' '}
                  accepted as a poster at the <strong>NeurIPS&nbsp;2026 Workshop on AI for
                  Meta-Science</strong> (AI4MetaScience, non-archival).
                </p>
              </div>
              <div className="news-item">
                <time className="news-date" dateTime="2026-09">2026.09</time>
                <p className="news-body">
                  <span className="news-dot news-dot-research"></span>
                  <a href="https://openreview.net/forum?id=b0yKEdAXEr" target="_blank" rel="noopener noreferrer">
                    When Should the Agent Speak?
                  </a>{' '}
                  published in <strong>TMLR</strong> (Transactions on Machine Learning Research), a
                  survey of intervention timing for always-on assistants.
                </p>
              </div>
              <div className="news-item">
                <time className="news-date" dateTime="2026-09">2026.09</time>
                <p className="news-body">
                  <span className="news-dot news-dot-building"></span>
                  New interactive note:{' '}
                  <a href="/articles/equalizer-amplifier">Same Tool, Opposite Verdicts</a>, the
                  companion to the HHAI&nbsp;2026 paper.
                </p>
              </div>
            </div>
            <details className="news-archive">
              <summary>Earlier updates <span>2025–2026</span></summary>
              <div className="news-list">
                <div className="news-item">
                  <time className="news-date" dateTime="2026-09">2026.09</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-building"></span>
                    Fixes merged upstream in openai-agents-python, docling, acme.sh, and docx-editor.{' '}
                    <a href="/opensource#upstream-contributions">Upstream contributions</a>
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2026-07">2026.07</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-research"></span>New preprint:{' '}
                    <a href="https://doi.org/10.5281/zenodo.21696223" target="_blank" rel="noopener noreferrer">
                      Recombination or Discovery?
                    </a>
                    , a retrieval-grounded novelty audit of machine-generated research papers.
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2026-07">2026.07</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-research"></span>New preprint:{' '}
                    <a href="https://doi.org/10.5281/zenodo.21452779" target="_blank" rel="noopener noreferrer">
                      Weakening in Real Time
                    </a>
                    , on the decade-long decoupling of artifact reuse and citation.
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2026-07">2026.07</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-research"></span>
                    <a href="https://doi.org/10.3233/FAIA260506" target="_blank" rel="noopener noreferrer">
                      AI as Equalizer or Amplifier?
                    </a>{' '}
                    published in the <strong>HHAI&nbsp;2026</strong> proceedings (IOS Press, FAIA
                    vol.&nbsp;423, open access).
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2026-07">2026.07</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-building"></span>
                    New interactive notes:{' '}
                    <a href="/articles/citation-decoupling">citation decoupling</a>,{' '}
                    <a href="/articles/intervention-timing">intervention timing</a>, and the{' '}
                    <a href="/articles/acl-2026-citation-audit">ACL 2026 citation audit</a>.
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2026-06">2026.06</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-research"></span>Joined the{' '}
                    <a href="/research#service">NeurIPS 2026 Ethics Review Committee</a>.
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2026-04">2026.04</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-research"></span>
                    <a href="https://arxiv.org/abs/2512.10961" target="_blank" rel="noopener noreferrer">
                      AI as Equalizer or Amplifier?
                    </a>{' '}
                    accepted to <strong>HHAI&nbsp;2026</strong> (Brussels; IOS Press proceedings).
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2026-01">2026.01</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-research"></span>New preprint:{' '}
                    <a href="https://arxiv.org/abs/2601.00821" target="_blank" rel="noopener noreferrer">
                      Fidelity Before Structure
                    </a>
                    , a controlled ablation of memory representations for long LLM conversations.
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2026-01">2026.01</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-building"></span>Interviewed by Sanjay Singhania
                    on Medium:{' '}
                    <a
                      href="https://medium.com/@sanjays_8381/if-i-had-to-launch-ai-in-2026-id-start-here-expert-interview-ca62024f2ae8"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      The Truth About AI Right Now
                    </a>
                    , on what actually works in real deployments.
                  </p>
                </div>
                <div className="news-item">
                  <time className="news-date" dateTime="2025-08">2025.08</time>
                  <p className="news-body">
                    <span className="news-dot news-dot-research"></span>New preprint:{' '}
                    <a href="https://arxiv.org/abs/2508.13171" target="_blank" rel="noopener noreferrer">
                      Cognitive Workspace: Active Memory Management for LLMs
                    </a>
                    .
                  </p>
                </div>
              </div>
            </details>
            <p className="news-legend" aria-hidden="true">
              <span>
                <span className="news-dot news-dot-research"></span>Research
              </span>
              <span>
                <span className="news-dot news-dot-building"></span>Building &amp; writing
              </span>
            </p>
          </div>
        </section>

      </main>
    </div>
  )
}
