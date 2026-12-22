import { Fragment, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SilkBackground from './SilkBackground'
import SparkDust from './SparkDust'
import { experiences, mailto, subjects } from '../data/site'
import './hero.css'

gsap.registerPlugin(ScrollTrigger)

/** Base-path aware public asset URL. */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const heroWords = ['A', 'celebration', 'they', 'can']

export default function Hero({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const rigRef = useRef<HTMLDivElement>(null)
  const quickRef = useRef<{ rx: gsap.QuickToFunc; ry: gsap.QuickToFunc } | null>(null)

  const birthday = experiences[0]
  const valentine = experiences[1]

  /* ---------- gentle scroll parallax (no pinning, no scroll-jacking) ---------- */
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.to('.hero-stage', {
        y: -40,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [reduced])

  const onStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const rig = rigRef.current
    const stage = stageRef.current
    if (!rig || !stage) return
    if (!quickRef.current) {
      quickRef.current = {
        rx: gsap.quickTo(rig, 'rotationX', { duration: 0.8, ease: 'power3' }),
        ry: gsap.quickTo(rig, 'rotationY', { duration: 0.8, ease: 'power3' }),
      }
    }
    const r = stage.getBoundingClientRect()
    const px = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)))
    const py = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)))
    quickRef.current.ry(px * 5)
    quickRef.current.rx(py * -4)
  }

  const onStageLeave = () => {
    quickRef.current?.rx(0)
    quickRef.current?.ry(0)
  }

  return (
    <section ref={rootRef} className="hero" id="top">
      <SilkBackground className="hero-silk" />
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />
      {!reduced && (
        <div className="hero-dust">
          <SparkDust preset="light" count={38} reduced={reduced} />
        </div>
      )}

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow glass">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            Interactive celebration experiences
          </p>

          <h1 className="display-1 hero-title">
            {heroWords.map((w, i) => (
              <Fragment key={w}>
                <span className="wr" style={{ ['--i' as string]: i }}>
                  {w}
                </span>{' '}
              </Fragment>
            ))}
            <em className="serif-it hero-em wr" style={{ ['--i' as string]: 4 }}>
              open,
            </em>{' '}
            <span className="wr" style={{ ['--i' as string]: 5 }}>
              not
            </span>{' '}
            <span className="wr" style={{ ['--i' as string]: 6 }}>
              just
            </span>{' '}
            <span className="wr" style={{ ['--i' as string]: 7 }}>
              receive.
            </span>
          </h1>

          <p className="lead hero-sub">
            We craft a personal, cinematic web experience for someone you love. One private link — they
            open it, explore it, and remember it.
          </p>

          <div className="hero-ctas">
            <a
              className="btn btn-primary"
              href={birthday.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the live Birthday preview
              <svg className="arrow" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                <path d="M2.5 7.5h9M8 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="link-quiet" href="#experiences">
              Explore experiences
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M6 2v8M2.5 6.5L6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <p className="hero-live-links">
            Also live:
            <a href={valentine.previewUrl} target="_blank" rel="noopener noreferrer">
              Valentine&rsquo;s Week preview
              <svg width="11" height="11" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path d="M3 10 10 3M4.6 3H10v5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <span className="hero-live-sep" aria-hidden="true">
              ·
            </span>
            <a href={mailto(subjects.general)}>Start a celebration</a>
          </p>

          <ul className="hero-facts">
            <li>One private link</li>
            <li>Opens in any browser</li>
            <li>Crafted by hand</li>
          </ul>
        </div>

        <div className="hero-stage" ref={stageRef} onPointerMove={onStageMove} onPointerLeave={onStageLeave}>
          <div className="hero-orbit" aria-hidden="true" />
          <div className="hero-rig" ref={rigRef}>
            <div className="hero-rig-in">
              {/* Real screenshot of the live Birthday Experience — links to the live product. */}
              <a
                className="shot-phone"
                href={birthday.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the live Birthday Experience preview in a new tab"
              >
                <span className="shot-phone-frame">
                  <img
                    className="shot-phone-img"
                    src={asset(birthday.shot)}
                    alt={birthday.shotAlt}
                    width={780}
                    height={1688}
                    decoding="async"
                    fetchPriority="high"
                  />
                  <span className="shot-phone-gloss" aria-hidden="true" />
                </span>
                <span className="shot-open">
                  <span className="chip-dot" aria-hidden="true" />
                  Open live preview
                  <svg width="12" height="12" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M3 10 10 3M4.6 3H10v5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>

              {/* Second live product, smaller and behind — same honesty, different identity. */}
              <a
                className="shot-card glass"
                href={valentine.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the live Valentine's Week preview in a new tab"
              >
                <img
                  className="shot-card-img"
                  src={asset(valentine.shot)}
                  alt={valentine.shotAlt}
                  width={1536}
                  height={1140}
                  loading="lazy"
                  decoding="async"
                />
                <span className="shot-card-foot">
                  <span>
                    Valentine&rsquo;s Week <em>· live</em>
                  </span>
                  <svg width="11" height="11" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                    <path d="M3 10 10 3M4.6 3H10v5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>

              <span className="chip chip-live glass">
                <span className="chip-dot" aria-hidden="true" />
                Live now — the real product
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-cue" aria-hidden="true">
        <span className="hero-cue-line" />
        <span className="hero-cue-text">Scroll to open</span>
      </div>
    </section>
  )
}
