import type { CSSProperties, ReactNode } from 'react'

type Props = {
  kind: string
  fraction: number
  reference?: number
  slow?: boolean
  children?: ReactNode
}

// The plotted range uses 80% of the track to leave room for the trailing value.
export default function FigureBar({ kind, fraction, reference, slow, children }: Props) {
  return (
    <span className="mem-bar-track mem-bar-window">
      {reference !== undefined && (
        <span className="pc-amp-ghost" style={{ width: `${reference * 80}%` }} />
      )}
      <span
        className={`mem-bar-motion${slow ? ' pc-amp-bar' : ''}`}
        style={{ '--fraction': fraction } as CSSProperties}
      >
        <span className={`mem-bar mem-bar-${kind}`} />
        {children !== undefined && <span className="mem-bar-value">{children}</span>}
      </span>
    </span>
  )
}
