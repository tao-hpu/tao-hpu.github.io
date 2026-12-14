import type { Metadata } from 'next'
import SectionHeader from '@/components/SectionHeader'
import styles from './building.module.css'

export const metadata: Metadata = {
  title: 'Building',
  alternates: { canonical: '/building' },
  description:
    'Tao An and FIM Labs build FIM One, a source-available enterprise agent platform, Zico for contracts, research tools, and AI systems for public institutions.',
  openGraph: {
    title: 'Building · Tao An',
    description: 'FIM products and selected production deployments.',
    url: 'https://tao-hpu.github.io/building',
  },
}

const PRODUCTS = [
  {
    name: 'Zico',
    href: 'https://zico.fim.ai/',
    category: 'Contracts · 中文',
    description:
      'Draft, negotiate and archive contracts on your own servers. Run AI risk reviews and route approvals through your office software.',
  },
  {
    name: 'Aha.',
    href: 'https://aha.fim.ai',
    category: 'Reading · 中文',
    description:
      'Paste an arXiv link to read the paper alongside a plain-language explanation. Free to use.',
  },
  {
    name: 'Cito',
    href: 'https://cito.fim.ai',
    category: 'Literature search',
    description:
      'Start with one paper. Cito uses SPECTER2 embeddings to find related work in Semantic Scholar.',
  },
  {
    name: 'Hido',
    href: 'https://hido.fim.ai',
    category: 'Peer review',
    description:
      'Share an anonymized copy of a GitHub repository for double-blind review. Reviewers can browse, download or clone it without signing in.',
  },
]

// Omit the role where the terms of the engagement are undocumented.
const DEPLOYMENTS = [
  {
    client: 'Tsinghua University',
    role: 'Direct',
    title: 'AI writing platform',
    summary: 'Students get feedback on grammar and logic as they write. Teachers get help with grading.',
  },
  {
    client: 'Government',
    role: 'Self-built',
    title: 'Regulatory document and legal aid review',
    summary: 'A custom model with retrieval cut review time from weeks to hours and reduced manual work by over 60%.',
  },
  {
    client: 'China Customs',
    role: 'Subcontractor',
    title: 'Trade analytics and species identification',
    summary: 'One tool tracks trade indices. Another uses AI to identify species for import checks.',
  },
  {
    client: 'Peking Union Medical College Hospital',
    role: 'Application layer',
    title: 'Gynecology knowledge graph',
    summary: 'The graph organizes clinical knowledge to support treatment decisions.',
  },
  {
    client: 'Peking Union Medical College Hospital',
    role: 'Application layer',
    title: 'Pelvic organ prolapse surgery',
    summary: 'A decision support tool recommends surgical approaches.',
  },
  {
    client: 'Beijing Ditan Hospital',
    role: 'Co-built',
    title: 'Atlas follow-up care platform',
    summary: 'Specialty departments use Atlas to coordinate patient care between visits.',
  },
  {
    client: 'Beijing Ditan Hospital',
    role: 'Pro bono',
    title: 'HIV drug interaction reference',
    summary: 'A lookup tool for interactions between HIV medications, built with the WHO Collaborating Centre.',
  },
  {
    client: 'Peking University',
    title: 'Quantitative paleontology',
    summary: 'A platform for analyzing paleontological data and teaching quantitative methods.',
  },
]

const SCREENSHOT = '/images/fim-one-dag-planner.png'

export default function Building() {
  return (
    <div className="subpage building-page">
      <main className="page-building" id="main">
        <SectionHeader
          title="Building"
          links={[
            { href: '#flagship', label: 'FIM One' },
            { href: '#products', label: 'Products' },
            { href: '#deployments', label: 'Deployments' },
            { href: '#media', label: 'Featured in' },
          ]}
        >
          I founded <a href="https://fim.ai" target="_blank" rel="noopener noreferrer">FIM Labs</a>{' '}
          (Singapore · Beijing). We build AI tools for law, government, healthcare and research.
        </SectionHeader>

        <div className="section-shell">
          <section id="flagship" className={styles.flagship}>
            <div>
              <p className={styles.eyebrow}>Source-available · Self-hosted</p>
              <h2>FIM One</h2>
              <p className={styles.intro}>
                FIM One connects AI agents to a company’s existing databases, business software
                and chat tools. Teams choose their own models and build workflows in a visual editor.
              </p>
              <a
                className={styles.link}
                href="https://github.com/fim-ai/fim-one/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
              <p className={styles.license}>
                The FIM One Source Available License does not have OSI approval.
              </p>
            </div>
            <a className={styles.preview} href={SCREENSHOT} target="_blank" rel="noopener noreferrer">
              <figure>
                <img
                  src={SCREENSHOT}
                  width={2800}
                  height={1626}
                  alt="FIM One execution plan showing three parallel lookups feeding a single comparison step."
                />
                <figcaption>
                  The agent looks up Python, Rust and Go in parallel, then compares them.
                  <span>View full size <span aria-hidden="true">↗</span></span>
                </figcaption>
              </figure>
            </a>
          </section>

          <section id="products" className={styles.section}>
            <header className={styles.heading}>
              <h2>Other products</h2>
              <a className={styles.link} href="/opensource">
                Open source <span aria-hidden="true">→</span>
              </a>
            </header>
            <ul className={styles.products}>
              {PRODUCTS.map((product) => (
                <li key={product.name}>
                  <a href={product.href} target="_blank" rel="noopener noreferrer">
                    <span className={styles.category}>{product.category}</span>
                    <h3>{product.name} <span aria-hidden="true">↗</span></h3>
                    <p>{product.description}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section id="deployments" className={styles.section}>
            <h2 id="deployments-heading">Selected deployments</h2>
            <table className={styles.deployments} aria-labelledby="deployments-heading">
              <thead>
                <tr>
                  <th scope="col">Institution</th>
                  <th scope="col">Project</th>
                  <th scope="col">FIM’s role</th>
                </tr>
              </thead>
              <tbody>
                {DEPLOYMENTS.map((project) => (
                  <tr key={project.title}>
                    <td>{project.client}</td>
                    <th scope="row">
                      {project.title}
                      <p>{project.summary}</p>
                    </th>
                    <td>{project.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section id="media" className={styles.section}>
            <h2>Featured in</h2>
            <a
              className={styles.interview}
              href="https://medium.com/@sanjays_8381/if-i-had-to-launch-ai-in-2026-id-start-here-expert-interview-ca62024f2ae8"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Medium · Sanjay Singhania</span>
              <h3>The Truth About AI Right Now: An Expert Interview Without the Hype <span aria-hidden="true">↗</span></h3>
              <time dateTime="2026-01">January 2026</time>
            </a>
          </section>
        </div>
      </main>
    </div>
  )
}
