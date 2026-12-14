const accent = 'var(--color-accent-ink)'
const ink = 'var(--color-text)'

function BasisGrid({ shear }: { shear: number }) {
  const ticks = [-2, -1, 0, 1, 2]
  return (
    <g transform={`matrix(1 0 ${-shear} 1 0 0)`}>
      {ticks.map((i) => (
        <path
          key={i}
          d={`M -54 ${i * 27} h 108 M ${i * 27} -54 v 108`}
          stroke={ink} strokeOpacity={i === 0 ? 0.45 : 0.16}
        />
      ))}
      <path d="M0 0 H27 V-27 H0 Z" fill={accent} fillOpacity="0.12" />
      <path d="M0 0 H27 M0 0 V-27" stroke={accent} strokeWidth="2.5" />
      <path d="M27 0 l-7 -4 v8 Z M0 -27 l4 7 h-8 Z" fill={accent} />
    </g>
  )
}

export function ShearFigure() {
  return (
    <svg viewBox="0 0 400 136" role="img" aria-label="A horizontal shear maps the unit square to a parallelogram.">
      <g transform="translate(62 68)"><BasisGrid shear={0} /></g>
      <g transform="translate(311 68)"><BasisGrid shear={0.5} /></g>
      <g fill={ink} textAnchor="middle" fontSize="15">
        <text x="155" y="50">1</text>
        <text x="186" y="50">½</text>
        <text x="155" y="70">0</text>
        <text x="186" y="70">1</text>
      </g>
      <path d="M147 35 h-5 v40 h5 M194 35 h5 v40 h-5" stroke={ink} fill="none" />
      <path d="M137 93 h67 l-7 -6 m7 6 l-7 6" stroke={accent} strokeWidth="1.6" fill="none" />
    </svg>
  )
}

export function CausalMaskFigure() {
  const words = ['I', 'read', 'the', 'paper', 'today']
  const current = 2
  return (
    <svg viewBox="0 0 400 136" role="img" aria-label="In causal attention the third token can attend to the first three tokens. The last two are masked.">
      {words.map((word, row) => (
        <g key={word} transform={`translate(62 ${9 + row * 24})`}>
          <text x="-11" y="15" textAnchor="end" fontSize="14" fill={row === current ? accent : ink}>{word}</text>
          {words.map((key, col) => (
            <rect key={key} x={col * 24} width="21" height="21" rx="1"
              fill={row === current && col <= row ? accent : ink}
              fillOpacity={col > row ? 0.06 : row === current ? 1 : 0.35}
            />
          ))}
        </g>
      ))}
      <path d="M187 67 h26" stroke={accent} />
      <g fontSize="14">
        <text x="224" y="49" fill={ink} fontWeight="500">Causal attention</text>
        <text x="224" y="72" fill={accent}>I read the</text>
        <text x="295" y="72" fill="var(--color-muted)" textDecoration="line-through">paper today</text>
        <text x="224" y="95" fill="var(--color-muted)">Future words masked</text>
      </g>
    </svg>
  )
}
