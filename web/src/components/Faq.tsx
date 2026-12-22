import { useState } from 'react'
import { faqs, site, mailto, subjects } from '../data/site'
import Reveal from './Reveal'
import './sections.css'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="section faq">
      <div className="wrap faq-grid">
        <Reveal className="faq-head">
          <div>
            <p className="eyebrow">Trust &amp; FAQ</p>
            <h2 className="display-2">
              Asked quietly, <em className="serif-it">answered honestly.</em>
            </h2>
            <p className="lead">
              If your question is not here, write to us. A real person replies — usually the same day.
            </p>
            <a className="link-quiet faq-mail" href={mailto(subjects.question)}>
              {site.email}
            </a>
          </div>
        </Reveal>

        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 45} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3 className="faq-q">
                  <button
                    type="button"
                    id={`faq-b-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-p-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-a" id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`}>
                  <div className="faq-a-inner">
                    <p>{f.a}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
