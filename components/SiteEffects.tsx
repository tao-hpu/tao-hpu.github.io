'use client'

import { useEffect } from 'react'

export default function SiteEffects() {
  useEffect(() => {
    // Print collapsed abstracts and references, then restore the reader's view.
    let closed: HTMLDetailsElement[] = []
    const expand = () => {
      closed = Array.from(document.querySelectorAll<HTMLDetailsElement>(
        'main details:not([open]):not(.article-toc-mobile)'
      ))
      closed.forEach((el) => { el.open = true })
    }
    const restore = () => {
      closed.forEach((el) => { el.open = false })
      closed = []
    }

    window.addEventListener('beforeprint', expand)
    window.addEventListener('afterprint', restore)
    return () => {
      window.removeEventListener('beforeprint', expand)
      window.removeEventListener('afterprint', restore)
    }
  }, [])

  return null
}
