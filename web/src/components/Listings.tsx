import { experiences, site } from '../data/site'
import Reveal from './Reveal'
import './listings.css'

function prng(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const artSparks = Array.from({ length: 16 }, (_, i) => ({
  x: Math.round(4 + prng(i + 3) * 92),
  y: Math.round(4 + prng(i + 31) * 88),
  s: 3 + Math.round(prng(i + 61) * 5),
  o: 0.35 + prng(i + 91) * 0.55,
  d: Math.round(prng(i + 121) * 40) / 10,
}))

function ArtWord({ theme }: { theme: 'plum' | 'wine' }) {
  if (theme === 'plum') {
    return (
      <>
        <span className="art-word art-word--plum">Wishora</span>
        <span className="art-sub">Birthday gift studio</span>
      </>
    )
  }
  return (
    <>
      <span className="art-word art-word--wine">
        Valentine <em>Week</em>
      </span>
      <span className="art-sub">8 days · 8 ways to say it</span>
    </>
  )
}

export default function Listings() {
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
          {experiences.map((ex, i) => (
            <Reveal key={ex.id} delay={i * 70} className="listing-wrap">
              <article className={`listing glass listing--${ex.theme}`}>
                <div className="listing-visual">
                  <div className={`listing-art listing-art--${ex.theme}`}>
                    <span className="art-orb art-orb-1" aria-hidden="true" />
                    <span className="art-orb art-orb-2" aria-hidden="true" />
                    {artSparks.map((s, j) => (
                      <span
                        key={j}
                        className="art-spark"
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
                    <div className="art-inner">
                      <span className="art-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
                          <path
                            d="M12 1.6c.6 5.3 4.5 9.2 9.8 9.8-5.3.6-9.2 4.5-9.8 9.8-.6-5.3-4.5-9.2-9.8-9.8 5.3-.6 9.2-4.5 9.8-9.8Z"
                            fill="currentColor"
                          />
                        </svg>
                      </span>
                      <ArtWord theme={ex.theme} />
                    </div>
                  </div>
                  <span className="listing-kicker">
                    <span className="listing-kicker-dot" aria-hidden="true" />
                    {ex.kicker}
                  </span>
                  <span className="listing-motif" aria-hidden="true">
                    {ex.motif}
                  </span>
                </div>

                <div className="listing-body">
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
                      className="btn btn-primary"
                      href={ex.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Preview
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
                    <a className="btn btn-ghost" href={ex.createHref}>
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
          <a
            className="link-quiet coming-link"
            href={`mailto:${site.email}?subject=${encodeURIComponent('Tell me when the next AquiraCraft experience is ready')}`}
          >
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
