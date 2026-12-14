'use client'

import { useState } from 'react'
import { PROMPTS, type PromptRow } from './preferenceCentroidData'

const CATS = ['factual', 'explain', 'judgment', 'advice', 'creative'] as const

const W = 560
const H = 300
const PAD = { left: 60, right: 23, top: 12, bottom: 50 }
const YMAX = 0.62

function x(consensus: number) {
  return PAD.left + (consensus / 100) * (W - PAD.left - PAD.right)
}
function y(disp: number) {
  return H - PAD.bottom - (Math.min(disp, YMAX) / YMAX) * (H - PAD.top - PAD.bottom)
}

export default function DispersionScatter() {
  const [model, setModel] = useState<'claude' | 'gpt4o'>('claude')
  const [promptId, setPromptId] = useState('5_creative_open/0')
  const selected = PROMPTS.find((p) => p.id === promptId) ?? PROMPTS[0]

  const disp = (p: PromptRow) => (model === 'claude' ? p.claudeDisp : p.gpt4oDisp)

  return (
    <figure className="pc-scatter">
      <div className="mem-explorer-metrics" role="group" aria-label="Model">
        <button
          type="button"
          className={`mem-metric${model === 'claude' ? ' on' : ''}`}
          aria-pressed={model === 'claude'}
          onClick={() => setModel('claude')}
        >
          Claude Sonnet 4.6 (ρ = 0.85)
        </button>
        <button
          type="button"
          className={`mem-metric${model === 'gpt4o' ? ' on' : ''}`}
          aria-pressed={model === 'gpt4o'}
          onClick={() => setModel('gpt4o')}
        >
          GPT-4o replication (ρ = 0.84)
        </button>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="pc-scatter-svg" role="img"
        aria-label="Scatter plot: judge-scored consensus versus output dispersion for 20 prompts">
        {[0, 0.2, 0.4, 0.6].map((v) => (
          <g key={v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} className="pc-grid" />
            <text x={PAD.left - 6} y={y(v) + 3} className="pc-tick" textAnchor="end">
              {v.toFixed(1)}
            </text>
          </g>
        ))}
        {[0, 25, 50, 75, 100].map((v) => (
          <text key={v} x={x(v)} y={H - PAD.bottom + 21} className="pc-tick" textAnchor="middle">
            {v}
          </text>
        ))}
        <text x={(PAD.left + W - PAD.right) / 2} y={H - 4} className="pc-axis" textAnchor="middle">
          Judge consensus
        </text>
        <text
          x={16}
          y={(PAD.top + H - PAD.bottom) / 2}
          className="pc-axis"
          textAnchor="middle"
          transform={`rotate(-90 16 ${(PAD.top + H - PAD.bottom) / 2})`}
        >
          Output dispersion
        </text>
        {PROMPTS.map((p) => (
          <circle
            key={p.id}
            cx={x(p.consensus)}
            cy={y(disp(p))}
            r={6}
            className={`pc-dot pc-dot-${p.cat}`}
            onClick={() => setPromptId(p.id)}
          >
            <title>{`${p.prompt} · dispersion ${disp(p).toFixed(3)}, consensus ${p.consensus}`}</title>
          </circle>
        ))}
        <circle
          cx={x(selected.consensus)}
          cy={y(disp(selected))}
          r="9"
          fill="none"
          stroke="var(--color-text)"
          strokeWidth="2"
          pointerEvents="none"
        />
      </svg>

      <div className="pc-legend">
        {CATS.map((c) => (
          <span className="mem-legend-item" key={c}>
            <span className={`mem-legend-swatch pc-dot-${c}`} /> {c}
          </span>
        ))}
      </div>

      <label className="pc-picker">
        Prompt
        <select value={selected.id} onChange={(e) => setPromptId(e.target.value)}>
          {PROMPTS.map((p, i) => (
            <option key={p.id} value={p.id}>{i + 1}. {p.prompt}</option>
          ))}
        </select>
      </label>

      <div className="pc-detail">
        <p className="pc-detail-prompt">
          <span className={`lossy-fact-type pc-dot-${selected.cat}`}>{selected.cat}</span>
          {selected.prompt}
        </p>
        <p className="pc-detail-stats" aria-live="polite">
          dispersion {disp(selected).toFixed(3)} ({model === 'claude' ? 'Claude Sonnet 4.6' : 'GPT-4o'}) ·
          judge consensus {selected.consensus}/100
        </p>
        <ul className="pc-detail-samples">
          {selected.samples.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
        <p className="pc-detail-note">
          3 of the 25 sampled completions (from the Claude run, temperature 1.0).
        </p>
      </div>

      <figcaption>
        Each dot is one of the paper&rsquo;s 20 prompts: x is how much three held-out judge
        models, shown only the prompt, say knowledgeable people would agree on a good
        answer; y is the measured dispersion of 25 sampled completions (mean pairwise
        cosine distance). Judges never see an output, yet predict dispersion at Spearman
        &rho;&nbsp;=&nbsp;&minus;0.91. Select a dot or choose a prompt to read sample
        answers. Switch models to compare the results.
      </figcaption>
    </figure>
  )
}
