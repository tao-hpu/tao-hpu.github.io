import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import SectionHeader from '@/components/SectionHeader'
import { CausalMaskFigure, ShearFigure } from './course-figures'
import styles from './opensource.module.css'

export const metadata: Metadata = {
  title: 'Open Source',
  alternates: { canonical: '/opensource' },
  description:
    'Courses and developer tools by Tao An: linear algebra to attention, a from-scratch LLM course, algorithm visualizations, an IELTS whitepaper, a Chinese-English grammar reader, Tuto for citation-integrity auditing, AI-coding utilities, TLS automation, and merged upstream fixes.',
  keywords:
    'Tao An, open source, linalg-to-attention, llm-from-scratch, learn-llm, english-catalog, English grammar, ielts-whitepaper, IELTS, body-whitepaper, weight management, Tuto, citation integrity, citation auditing, research tools, nano-spec, Claude Code, AI coding tools, DevOps, ACME, SSL automation',
  openGraph: {
    title: 'Open Source · Tao An',
    description: 'Open courses, research tools, AI-coding utilities, and upstream contributions.',
    type: 'website',
    url: 'https://tao-hpu.github.io/opensource',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Open Source · Tao An',
    description: 'Open courses, research tools, AI-coding utilities, and upstream contributions.',
  },
}

type ResourceLink = {
  href: string
  label: string
}

type Resource = {
  title: string
  figure?: ReactNode
  zhTitle?: string
  detail: string
  description: ReactNode
  links: ResourceLink[]
}

const featuredCourses: Resource[] = [
  {
    title: 'Linear Algebra to Attention',
    figure: <ShearFigure />,
    zhTitle: '线性代数 → 注意力',
    detail: '35 interactive lessons in 9 parts · In Chinese · React / TypeScript',
    description:
      'Change a matrix and watch the grid move. Follow the same operations from vectors and projections to attention in a Transformer.',
    links: [
      { href: 'https://l2a.fim.ai', label: 'Read course' },
      { href: 'https://github.com/tao-hpu/linalg-to-attention', label: 'GitHub' },
    ],
  },
  {
    title: 'Build an LLM from Scratch',
    figure: <CausalMaskFigure />,
    zhTitle: '从 0 到 1 手搓大模型',
    detail: 'Interactive course · In Chinese · Python / React',
    description:
      'Start with a character-level bigram model and work up to GPT-2 124M. Inspect attention, training and sampling as you write the code.',
    links: [
      { href: 'https://learn-llm.fim.ai', label: 'Read course' },
      { href: 'https://github.com/tao-hpu/llm-from-scratch', label: 'Code on GitHub' },
      { href: 'https://github.com/tao-hpu/learn-llm', label: 'Site source' },
    ],
  },
]

const learningResources: Resource[] = [
  {
    title: 'Algorithm Visualization Lab',
    zhTitle: '算法可视化实验室',
    detail: 'Interactive notes · In Chinese · React / TypeScript',
    description: 'A notebook of interactive algorithms. Change an input and follow the steps of a sort or graph traversal.',
    links: [
      { href: 'https://algo.fim.ai', label: 'Explore the lab' },
      { href: 'https://github.com/tao-hpu/algo-viz', label: 'GitHub' },
    ],
  },
  {
    title: 'IELTS Whitepaper',
    zhTitle: '雅思白皮书',
    detail: 'Course · In Chinese · React / TypeScript',
    description:
      'A guide to the four IELTS sections based on the official band descriptors. It covers score planning, question types, speaking and writing frameworks, and targeted practice.',
    links: [
      { href: 'https://ielts.fim.ai', label: 'Read online' },
      { href: 'https://github.com/tao-hpu/ielts-whitepaper', label: 'GitHub' },
    ],
  },
  {
    title: 'English Catalog',
    zhTitle: '英语名录',
    detail: 'Grammar reader · 20 sections in 4 parts · React / TypeScript',
    description:
      'A Chinese-English grammar reader for Chinese speakers. It starts with tense and aspect, then covers sentence patterns, clauses, non-finite verbs, common phrases, and language for meetings.',
    links: [
      { href: 'https://english.fim.ai', label: 'Read online' },
      { href: 'https://github.com/tao-hpu/english-catalog', label: 'GitHub' },
    ],
  },
  {
    title: 'Weight Management Whitepaper',
    zhTitle: '体重白皮书',
    detail: 'Guide in progress · In Chinese',
    description:
      'A sourced guide to losing weight and keeping it off. Its first section includes a calculator that compares long-term estimates for diet, exercise, and a combination of the two.',
    links: [
      { href: 'https://body.fim.ai', label: 'Read online' },
      { href: 'https://github.com/tao-hpu/body-whitepaper', label: 'GitHub' },
    ],
  },
]

const researchTools: Resource[] = [
  {
    title: 'Tuto',
    detail: 'Citation auditing · Python · Apache-2.0',
    description:
      'Checks whether references exist and support the claims they accompany. Its ACL 2026 audit confirmed 2 nonexistent references among 209,985 across 4,459 papers. Three claim-support estimates (0.95%, 5.66%, and 6.12%) diverged due to an unlogged judge model.',
    links: [
      { href: 'https://github.com/tao-hpu/tuto', label: 'GitHub' },
      { href: 'https://tuto.fim.ai/report', label: 'Report' },
      { href: 'https://tuto.fim.ai/check', label: 'Check a paper' },
      { href: '/articles/acl-2026-citation-audit', label: 'Companion note' },
    ],
  },
  {
    title: 'awesome-proactive-agents',
    detail: 'Literature map · English and Chinese',
    description:
      'Maps research on when AI assistants should act unprompted across five stages: signals, decision, action, memory, and evaluation and self-improvement. Entries draw on full-text reads. Pull requests are welcome.',
    links: [{ href: 'https://github.com/tao-hpu/awesome-proactive-agents', label: 'GitHub' }],
  },
]

const developerTools: Resource[] = [
  {
    title: 'nano-spec',
    detail: 'Task specification',
    description: 'A short task specification for AI-assisted development that captures the goal, constraints, and acceptance criteria.',
    links: [{ href: 'https://github.com/tao-hpu/nano-spec', label: 'GitHub' }],
  },
  {
    title: 'ccmap',
    detail: 'CLI · TypeScript',
    description: 'Turns local Claude Code and Codex usage into a GitHub-style heatmap for an embeddable badge or shareable HTML report.',
    links: [{ href: 'https://github.com/tao-hpu/ccmap', label: 'GitHub' }],
  },
  {
    title: 'certease',
    detail: 'TLS automation · Bash',
    description: (
      <>
        Automates certificate setup across standard, LNMP, and BT panel nginx installs. Includes{' '}
        <code>doctor</code> and <code>status</code> commands and falls back from ZeroSSL to
        Let&apos;s Encrypt.
      </>
    ),
    links: [{ href: 'https://github.com/tao-hpu/certease', label: 'GitHub' }],
  },
]

type UpstreamProject = {
  repo: string
  tag: string
  pulls: { number: number; summary: ReactNode }[]
}

// Merged pull requests authored by tao-hpu in repositories outside tao-hpu/* and fim-ai/*.
const upstreamContributions: UpstreamProject[] = [
  {
    repo: 'openai/openai-cookbook',
    tag: 'Documentation',
    pulls: [
      {
        number: 2841,
        summary: (
          <>Fixes figure paths to <code>../../images/</code> in two Deep Research API notebooks.</>
        ),
      },
    ],
  },
  {
    repo: 'docling-project/docling',
    tag: 'Python',
    pulls: [
      {
        number: 4336,
        summary: 'Renders nine East Asian DOCX numbering formats as list markers.',
      },
    ],
  },
  {
    repo: 'docling-project/docling-core',
    tag: 'Python',
    pulls: [
      {
        number: 799,
        summary: 'Preserves Markdown list markers containing Unicode letters or digits in AUTO mode, including 第九条 and ①.',
      },
    ],
  },
  {
    repo: 'acmesh-official/acme.sh',
    tag: 'Shell',
    pulls: [
      {
        number: 7278,
        summary: 'Checks a temporary config copy before replacing the original so a full disk leaves the original intact.',
      },
    ],
  },
  {
    repo: 'openai/openai-agents-python',
    tag: 'Python',
    pulls: [
      {
        number: 5142,
        summary: 'Resumes a paused agent-as-tool run with the nested agent that serialized its state.',
      },
    ],
  },
  {
    repo: 'eigenpal/docx-editor',
    tag: 'TypeScript',
    pulls: [
      {
        number: 539,
        summary: <>Measures and renders CJK text in the document&apos;s <code>eastAsia</code> font.</>,
      },
      {
        number: 540,
        summary: 'Wraps CJK text at the column width using Unicode line breaks and rules for where punctuation can appear.',
      },
    ],
  },
  {
    repo: 'unicodeveloper/awesome-nextjs',
    tag: 'Curated list',
    pulls: [{ number: 373, summary: 'Adds FIM Agent to the curated Next.js list.' }],
  },
  {
    repo: 'kyrolabs/awesome-agents',
    tag: 'Curated list',
    pulls: [{ number: 196, summary: 'Adds FIM Agent to the curated agents list.' }],
  },
  {
    repo: 'PaddlePaddle/PaddleFormers',
    tag: 'Documentation',
    pulls: [
      {
        number: 1800,
        summary: 'Removes an outdated claim in the CPM-LM README about one-line prediction in plato-mini.',
      },
    ],
  },
  {
    repo: 'PaddlePaddle/PaddleNLP',
    tag: 'Documentation',
    pulls: [
      {
        number: 1675,
        summary: <>Fixes the VisualDL launch example to pass <code>--logdir</code>.</>,
      },
    ],
  },
]

function ProjectLink({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  const isExternal = href.startsWith('https://')

  return (
    <a
      href={href}
      aria-label={label}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  )
}

function ResourceItem({ resource }: { resource: Resource }) {
  return (
    <li className={styles.resource}>
      {resource.figure ? (
        <ProjectLink href={resource.links[0].href}>
          {resource.figure}
          <h3>{resource.title}</h3>
        </ProjectLink>
      ) : (
        <h3>{resource.title}</h3>
      )}
      {resource.zhTitle && (
        <p className={styles.originalTitle} lang="zh-Hans">{resource.zhTitle}</p>
      )}
      <p className={styles.detail}>{resource.detail}</p>
      <p className={styles.description}>{resource.description}</p>
      <ul className={styles.links}>
        {resource.links.map(({ href, label }) => (
          <li key={href}>
            <ProjectLink href={href} label={`${label} for ${resource.title}`}>{label}</ProjectLink>
          </li>
        ))}
      </ul>
    </li>
  )
}

const pageLinks = [
  { href: '#learning', label: 'Learning' },
  { href: '#upstream-contributions', label: 'Upstream PRs' },
  { href: '#research-tools', label: 'Research tools' },
  { href: '#ai-coding', label: 'AI coding & ops' },
]

const upstreamPullCount = upstreamContributions.reduce((count, { pulls }) => count + pulls.length, 0)

export default function OpenSource() {
  return (
    <div className="subpage opensource-page">
      <main className="page-opensource" id="main">
        <SectionHeader title="Open Source" links={pageLinks}>
          I publish interactive courses and tools on GitHub and contribute fixes to the projects I use.
        </SectionHeader>

        <section className={`section-shell ${styles.section} ${styles.learning}`} id="learning">
          <h2>Learning</h2>
          <ul className={styles.featuredCourses}>
            {featuredCourses.map((resource) => <ResourceItem key={resource.title} resource={resource} />)}
          </ul>
          <ul className={styles.learningResources}>
            {learningResources.map((resource) => <ResourceItem key={resource.title} resource={resource} />)}
          </ul>
        </section>

        <section className={`section-shell ${styles.section}`} id="upstream-contributions">
          <span className={styles.legacyAnchor} id="contributions" aria-hidden="true" />
          <header className={styles.sectionHeader}>
            <h2>Upstream contributions</h2>
            <p>{upstreamPullCount} merged pull requests across {upstreamContributions.length} projects maintained by others.</p>
          </header>
          <ul className={styles.upstreamList}>
            {upstreamContributions.map(({ repo, tag, pulls }) => (
              <li className={styles.upstreamRow} key={repo}>
                <div className={styles.repo}>
                  <h3><ProjectLink href={`https://github.com/${repo}`}>{repo}</ProjectLink></h3>
                  <p className={styles.detail}>{tag}</p>
                </div>
                <ul className={styles.pullList}>
                  {pulls.map(({ number, summary }) => (
                    <li key={number}>
                      <ProjectLink
                        href={`https://github.com/${repo}/pull/${number}`}
                        label={`Pull request ${number} in ${repo}`}
                      >
                        #{number}
                      </ProjectLink>
                      <span>{summary}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className={styles.more}>
            I write about selected fixes on my{' '}
            <ProjectLink href="https://github.com/tao-hpu#-selected-contributions">GitHub profile</ProjectLink>.
          </p>
        </section>

        <section className={`section-shell ${styles.section}`} id="research-tools">
          <h2>Research tools</h2>
          <ul className={styles.researchTools}>
            {researchTools.map((resource) => <ResourceItem key={resource.title} resource={resource} />)}
          </ul>
        </section>

        <section className={`section-shell ${styles.section}`} id="ai-coding">
          <h2>AI coding &amp; ops</h2>
          <ul className={styles.developerTools}>
            {developerTools.map((resource) => <ResourceItem key={resource.title} resource={resource} />)}
          </ul>
        </section>

        <aside className={`section-shell ${styles.licenseNote}`} aria-label="Licensing and related work">
          <p>Project code uses MIT or Apache-2.0. Each repository lists any separate license for its course text.</p>
          <p>
            See <ProjectLink href="/building">Building</ProjectLink> for product work and client deployments.{' '}
            <ProjectLink href="https://github.com/fim-ai/fim-one">FIM One</ProjectLink> is a source-available agent platform.
          </p>
        </aside>
      </main>
    </div>
  )
}
