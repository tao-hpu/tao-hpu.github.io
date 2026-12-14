'use client'

import { useEffect, useRef, useState } from 'react'

type TocItem = { id: string; text: string; sub: boolean }

const MIN_HEADINGS = 3

export default function ArticleToc() {
  const [items, setItems] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState('')
  const desktop = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Read the IDs assigned by rehype-slug, including punctuation and repeated headings.
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>('.article-prose h2[id], .article-prose h3[id]')
    )
    if (headings.filter((el) => el.tagName === 'H2').length < MIN_HEADINGS) return

    const citation = document.getElementById('cite-note')
    if (citation) headings.push(citation)
    setItems(headings.map((el) => ({
      id: el.id,
      text: el.textContent ?? '',
      sub: el.tagName === 'H3',
    })))

    const update = () => {
      const line = Math.max(110, window.innerHeight * 0.22)
      let current = ''
      for (const el of headings) {
        if (el.getBoundingClientRect().top > line) break
        current = el.id
      }
      setActiveId(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    // Follow long outlines without scrolling the article or moving keyboard focus.
    const list = desktop.current
    if (!list || !list.clientHeight) return
    const current = list.querySelector<HTMLElement>('[aria-current]')
    if (!current) {
      list.scrollTop = 0
      return
    }
    const top = current.offsetTop
    const bottom = top + current.offsetHeight
    if (top < list.scrollTop) list.scrollTop = top
    if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight
  }, [activeId, items])

  if (!items.length) return null

  const outline = (
    <ul>
      {items.map(({ id, text, sub }) => (
        <li key={id} className={sub ? 'article-toc-sub' : undefined}>
          <a href={`#${id}`} aria-current={activeId === id ? 'location' : undefined}>
            {text}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <nav className="article-toc" aria-label="On this page">
      <details
        className="article-toc-mobile"
        onClick={(event) => {
          if ((event.target as Element).closest('a')) event.currentTarget.open = false
        }}
      >
        <summary>On this page</summary>
        {outline}
      </details>
      <div className="article-toc-desktop">
        <p>On this page</p>
        <div className="article-toc-scroll" ref={desktop}>{outline}</div>
      </div>
    </nav>
  )
}
