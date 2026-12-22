import type { PointerEvent as ReactPointerEvent } from 'react'
import { experiences, mailto, subjects } from '../data/site'
import Reveal from './Reveal'
import './listings.css'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

function prng(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

/* golden sparks for the Birthday panel — deterministic, so SSR/CSR match */
const goldSparks = Array.from({ length: 18 }, (_, i) => ({
  x: Math.round(4 + prng(i + 3) * 52),
  y: Math.round(4 + prng(i + 31) * 88),
  s: 3 + Math.round(prng(i + 61) * 5),
  o: 0.4 + prng(i + 91) * 0.5,
  d: Math.round(prng(i + 121) * 40) / 10,
}))

export default function Listings() {
  const cards = experiences

  /* gentle physical tilt on mouse only; touch devices get a static card */
  const onTilt = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${px * 4.6}deg`)
    el.style.setProperty('--rx', `${-py * 3.6}deg`)
    el.style.setProperty('--mx', `${(px + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(py + 0.5) * 100}%`)
  }
  const onTiltLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }

  return (
    <section id="experiences" className="section listings">
      <div className="wrap">
        <Reveal className="listings-head">
          <p className="eyebrow">The experiences</p>
          <h2 className="display-2">
            Two ways to say it, <em className="serif-it">both unforgettable.</em>
          </h2>
          <p className="lead">
            Each one is built around a single person. Open the live previews — they are real, and they are
            the product.
          </p>
        </Reveal>

        <div className="listing-grid">
          {cards.map((ex, i) => (
            <Reveal key={ex.id} delay={i * 70} className="listing-wrap">
              <div className={`tilt tilt--${ex.theme}`} onPointerMove={onTilt} onPointerLeave={onTiltLeave}>
                <article className={`listing listing--${ex.theme}`}>
                  <div className="listing-visual">
                    {ex.theme === 'plum' ? (
                      <div className="lv lv--plum">
                        {goldSparks.map((s, j) => (
                          <span
                            key={j}
                            className="lv-spark"
                            aria-hidden="true"
                            style={{
                              left: `${s.x}%`,
                              top: `${s.y}%`,
                              width: s.s,
                              height: s.s,
                              opacity: s.o,
                              animationDelay: `${s.d}s`,
                            }}
                          />
                        ))}
                        <span className="lv-word">
                          Wishora
                          <em>Birthday gift studio</em>
                        </span>
                        <span className="lv-phone">
                          <img
                            src={asset(ex.shot)}
                            alt={ex.shotAlt}
                            width={780}
                            height={1688}
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                        <span className="listing-motif" aria-hidden="true">
                          {ex.motif}
                        </span>
                      </div>
                    ) : (
                      <div className="lv lv--wine">
                        <picture>
                          {ex.shotMobile && <source media="(max-width: 640px)" srcSet={asset(ex.shotMobile)} />}
                          <img
                            className="lv-wide"
                            src={asset(ex.shot)}
                            alt={ex.shotAlt}
                            width={1920}
                            height={1200}
                            loading="lazy"
                            decoding="async"
                          />
                        </picture>
                        <span className="lv-wine-veil" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="listing-body">
                    <p className={`listing-kicker ${ex.theme === 'wine' ? 'listing-kicker--wine' : ''}`}>
                      <span className="listing-live-dot" aria-hidden="true" />
                      {ex.kicker}
                    </p>
                    <h3 className="listing-title">{ex.name}</h3>
                    <p className="listing-tagline">{ex.tagline}</p>
                    <p className="listing-desc">{ex.description}</p>

                    <ul className="listing-inside">
                      {ex.inside.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>

                    <div className="listing-meta">
                      <span>{ex.duration}</span>
                      <span className="listing-price">
                        from <strong>{ex.priceFrom}</strong>
                      </span>
                    </div>

                    <div className="listing-actions">
                      <a
                        className={`btn ${ex.theme === 'plum' ? 'btn-primary' : 'btn-cream'}`}
                        href={ex.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Preview live
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                          <path
                            d="M3 10 10 3M4.6 3H10v5.4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                      <a
                        className={`btn ${ex.theme === 'plum' ? 'btn-ghost' : 'btn-ghost btn-ghost--dark'}`}
                        href={mailto(ex.enquiry)}
                      >
                        Create
                        <svg className="arrow" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                          <path
                            d="M2.5 6.5h8M7 3l3.5 3.5L7 10"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="coming glass" delay={80}>
          <span className="coming-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path
                d="M12 3.2c.5 4.2 3.6 7.3 7.8 7.8-4.2.5-7.3 3.6-7.8 7.8-.5-4.2-3.6-7.3-7.8-7.8 4.2-.5 7.3-3.6 7.8-7.8Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path d="M19.5 17.2v3.6M17.7 19h3.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </span>
          <div className="coming-text">
            <span className="coming-tag">Coming soon</span>
            <h3 className="display-3">A new kind of celebration is on the workbench.</h3>
            <p>
              We are crafting the next experience by hand — nothing to sell yet. Leave us a note and we
              will tell you the day it is ready.
            </p>
          </div>
          <a className="link-quiet coming-link" href={mailto(subjects.comingSoon)}>
            Tell me when
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2.5 6h7M6.5 3l3 3-3 3"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
