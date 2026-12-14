import { PROMPTS } from '@/components/preferenceCentroidData'
import { memoryAccuracy } from '@/lib/memory-accuracy'
import { getArticle } from './registry'
import styles from './index.module.css'

const accent = 'var(--color-accent-ink)'
const ink = 'var(--color-text)'

function DispersionPlot() {
  return (
    <svg
      viewBox="0 0 320 158"
      role="img"
      aria-label="Across 20 prompts, Claude Sonnet 4.6 answers tend to vary less when judges expect more agreement."
    >
      <text x="0" y="13" className={styles.metric}>Output dispersion</text>
      <text x="320" y="13" textAnchor="end">Claude Sonnet 4.6</text>
      {[0, 0.2, 0.4, 0.6].map((v) => (
        <g key={v} transform={`translate(0 ${130 - v * 160})`}>
          <text x="21" y="4" textAnchor="end">{v.toFixed(1)}</text>
          <line x1="30" x2="308" />
        </g>
      ))}
      {PROMPTS.map(({ id, consensus, claudeDisp }) => (
        <circle
          key={id}
          cx={30 + consensus * 2.78}
          cy={130 - claudeDisp * 160}
          r="4.4"
          fill={accent}
          fillOpacity="0.83"
          stroke="var(--color-background)"
        />
      ))}
      <text x="30" y="152" textAnchor="middle">0</text>
      <text x="169" y="152" textAnchor="middle">Judge consensus</text>
      <text x="308" y="152" textAnchor="middle">100</text>
    </svg>
  )
}

function MemoryPlot() {
  const benchmarks = Object.values(memoryAccuracy)
  return (
    <svg
      viewBox="0 0 320 158"
      role="img"
      aria-label={benchmarks.map((b) =>
        `${b.label} accuracy was ${b.verbatim}% with verbatim chunks and ${b.artifactsWithGraph}% with extracted facts and a graph.`
      ).join(' ')}
    >
      <rect x="0" y="4" width="9" height="9" fill={accent} />
      <text x="15" y="13" className={styles.metric}>Verbatim chunks</text>
      <rect x="166" y="4" width="9" height="9" fill={ink} />
      <text x="181" y="13" className={styles.metric}>Extracted facts + graph</text>
      <line x1="0" x2="320" y1="130" y2="130" />
      {benchmarks.map((b, i) => (
        <g key={b.label} transform={`translate(${80 + i * 160} 0)`} textAnchor="middle">
          {[b.verbatim, b.artifactsWithGraph].map((value, j) => (
            <g key={j} transform={`translate(${j === 0 ? -26 : 26} 130)`} fill={j === 0 ? accent : ink}>
              <rect x="-20" y={-value * 1.26} width="40" height={value * 1.26} />
              <text y={-value * 1.26 - 7}>{value.toFixed(1)}%</text>
            </g>
          ))}
          <text y="152">{b.label}</text>
        </g>
      ))}
    </svg>
  )
}

function InterventionPlot() {
  // PRISM with the default false-alarm and missed-intervention costs in InterventionGate.
  const boundary = Array.from({ length: 51 }, (_, i) => {
    const need = i / 50
    const threshold = 1 / (1 + 4 * need)
    return `${30 + 278 * need},${(130 - 96 * threshold).toFixed(2)}`
  }).join(' ')

  return (
    <svg
      viewBox="0 0 320 158"
      role="img"
      aria-label="With a 1 to 4 cost ratio, PRISM lowers the acceptance threshold for intervening as the probability of needing help rises."
    >
      <text x="0" y="13" className={styles.metric}>P(accept)</text>
      <text x="320" y="13" textAnchor="end">PRISM · 1:4 cost ratio</text>
      {[0, 0.5, 1].map((v) => (
        <g key={v} transform={`translate(0 ${130 - v * 96})`}>
          <text x="21" y="4" textAnchor="end">{v.toFixed(1)}</text>
          <line x1="30" x2="308" />
        </g>
      ))}
      <polygon points={`308,34 ${boundary}`} fill={accent} fillOpacity="0.12" />
      <polyline points={boundary} fill="none" stroke={accent} strokeWidth="2" />
      <text x="222" y="66" fill={accent} textAnchor="middle">Intervene</text>
      <text x="83" y="116" textAnchor="middle">Stay silent</text>
      <text x="30" y="152" textAnchor="middle">0</text>
      <text x="169" y="152" textAnchor="middle">P(need)</text>
      <text x="308" y="152" textAnchor="middle">1</text>
    </svg>
  )
}

const features = [
  {
    note: getArticle('consensus-dispersion'),
    anchor: 'judges-who-never-see-an-output-predict-the-spread',
    copy: 'Pick a prompt to see how much the answers varied across 25 attempts.',
    Plot: DispersionPlot,
  },
  {
    note: getArticle('verbatim-memory'),
    anchor: 'the-result-and-the-trap-i-built-for-myself',
    copy: 'Compare answer accuracy across memory formats and question types.',
    Plot: MemoryPlot,
  },
  {
    note: getArticle('intervention-timing'),
    anchor: 'the-gate-rebuilt-from-first-principles-and-what-it-still-cannot-see',
    copy: 'Change the cost of a false alarm and see when an assistant decides to speak.',
    Plot: InterventionPlot,
  },
]

export default function SelectedNotes() {
  return (
    <section className={`section-shell ${styles.selection}`}>
      <h2>Selected interactive notes</h2>
      <div className={styles.plots}>
        {features.map(({ note, anchor, copy, Plot }) => (
          <a key={note.slug} href={`/articles/${note.slug}#${anchor}`}>
            <Plot />
            <div>
              <h3>{note.title}<span aria-hidden="true">→</span></h3>
              <p>{copy}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
