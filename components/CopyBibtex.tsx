'use client'

import { useRef, useState } from 'react'

export default function CopyBibtex({ bibtex }: { bibtex: string }) {
  const [label, setLabel] = useState('Copy BibTeX')
  const timer = useRef<number | undefined>(undefined)

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(bibtex)
      setLabel('Copied')
    } catch {
      const entry = document.querySelector('.article-cite .bibtex-pre')
      const selection = window.getSelection()
      if (entry && selection) {
        selection.selectAllChildren(entry)
        setLabel('Text selected')
      } else {
        setLabel('Copy manually')
      }
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setLabel('Copy BibTeX'), 2000)
  }

  return (
    <button type="button" className="copy-bibtex-btn" onClick={onCopy} aria-live="polite">
      {label}
    </button>
  )
}
