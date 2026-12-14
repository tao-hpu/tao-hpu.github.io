'use client'

import { useId, useState } from 'react'
import { memoryAccuracy } from '@/lib/memory-accuracy'

const benchmarks = Object.values(memoryAccuracy)

function Score({ label, value }: { label: string; value: number }) {
  const id = useId()
  // Five rows of 20 dots. Clip the last row at the fractional percentage.
  const fullHeight = Math.floor(value / 20) * 10
  const lastWidth = (value % 20) * 10

  return (
    <div className="memory-score">
      <dt>{label}</dt>
      <dd>
        {value.toFixed(1)}%
        <svg viewBox="0 0 200 50" aria-hidden="true">
          <defs>
            <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="5" r="3.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="200" height="50" fill={`url(#${id})`} opacity="0.14" />
          <path d={`M0 0H200V${fullHeight}H${lastWidth}v10H0Z`} fill={`url(#${id})`} />
        </svg>
      </dd>
    </div>
  )
}

export default function MemoryComparison() {
  const [selected, setSelected] = useState(benchmarks[0])
  const { label, questions, verbatim, artifactsWithGraph } = selected

  return (
    <figure className="memory-comparison">
      <figcaption>
        Answer accuracy
        <div role="group" aria-label="Benchmark">
          {benchmarks.map((benchmark) => (
            <button
              type="button"
              key={benchmark.label}
              aria-pressed={benchmark === selected}
              onClick={() => setSelected(benchmark)}
            >
              {benchmark.label}
            </button>
          ))}
        </div>
      </figcaption>
      <dl>
        <Score label="Verbatim chunks" value={verbatim} />
        <Score label="Extracted facts + graph" value={artifactsWithGraph} />
      </dl>
      <p aria-live="polite">
        {questions} questions on {label}. Verbatim chunks led by{' '}
        {(verbatim - artifactsWithGraph).toFixed(1)} percentage points.
      </p>
    </figure>
  )
}
