import { useEffect, useRef, useState } from 'react'
import { anatomy } from '../data/site'
import Reveal from './Reveal'
import './sections.css'

export default function Anatomy() {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const rows = Array.from(list.querySelectorAll<HTMLElement>('.anat-row'))
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.i)
            if (!Number.isNaN(idx)) setActive(idx)
          }
        }
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: 0 },
    )
    rows.forEach((r) => io.observe(r))
    return () => io.disconnect()
  }, [])

  return (
    <section id="anatomy" className="section anatomy">
      <div className="wrap anatomy-grid">
        <Reveal className="anatomy-head">
          <div>
            <p className="eyebrow">Anatomy of an experience</p>
            <h2 className="display-2">
              What is inside, <em className="serif-it">layer by layer.</em>
            </h2>
            <p className="lead">
              Every experience carries the same five layers — arranged by hand, differently every time.
              Nothing is templated, nothing is filler.
            </p>
          </div>
        </Reveal>

        <ol className="anat-list" ref={listRef}>
          {anatomy.map((a, i) => (
            <li key={a.n} className={`anat-row ${active === i ? 'is-active' : ''}`} data-i={i}>
              <span className="anat-n" aria-hidden="true">
                {a.n}
              </span>
              <div className="anat-body">
                <div className="anat-top">
                  <h3 className="anat-title">{a.title}</h3>
                  <span className="anat-tag">{a.tag}</span>
                </div>
                <p className="anat-text">{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
