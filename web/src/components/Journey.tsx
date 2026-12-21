import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './journey.css'

gsap.registerPlugin(ScrollTrigger)

type JourneyProps = {
  name: string
  reduced: boolean
}

const chapters = [
  {
    n: '01',
    title: 'Sealed',
    text: 'It starts quiet. One envelope, one glowing seal, and the feeling that something is waiting.',
  },
  {
    n: '02',
    title: 'Light escapes',
    text: 'The flap lifts, and warmth spills out into the room.',
  },
  {
    n: '03',
    title: 'Their name',
    text: 'Written in light, only for them — the moment it becomes theirs.',
  },
  {
    n: '04',
    title: 'Memories inside',
    text: 'A photo, a note, a song — arranged like keepsakes in a drawer.',
  },
  {
    n: '05',
    title: 'The finale',
    text: 'A full bloom of light. Then it settles — and stays with them.',
  },
]

/* deterministic pseudo-random so the spark field is stable between renders */
function prng(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

export default function Journey({ name, reduced }: JourneyProps) {
  const rootRef = useRef<HTMLElement>(null)
  const displayName = name.trim().slice(0, 18) || 'Aanya'

  useLayoutEffect(() => {
    if (reduced) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.set('.j-cap', { autoAlpha: 0, y: 12 })
      gsap.set('.j-envelope', { autoAlpha: 0, y: 44, scale: 0.94 })
      gsap.set('.j-name', { autoAlpha: 0, scale: 0.88, filter: 'blur(16px)', y: 0 })
      gsap.set('.j-card', { autoAlpha: 0, y: 90, scale: 0.92 })
      gsap.set('.j-finale-glow', { autoAlpha: 0, scale: 0.5 })
      gsap.set('.j-finale-line', { autoAlpha: 0, y: 14 })
      gsap.set('.j-spark', { autoAlpha: 0, scale: 0 })
      gsap.set('.j-flap', { rotationX: 0, transformOrigin: '50% 0%' })
      gsap.set('.j-seal', { scale: 1 })
      gsap.set('.j-ray-1, .j-ray-2', { autoAlpha: 0 })
      gsap.set('.j-ray-1', { scale: 0.5 })
      gsap.set('.j-ray-2', { scale: 0.6 })

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })

      const capIn = (i: number, at: number) => {
        tl.to(`.j-cap[data-i="${i}"]`, { autoAlpha: 1, y: 0, duration: 0.05 }, at)
      }
      const capOut = (i: number, at: number) => {
        tl.to(`.j-cap[data-i="${i}"]`, { autoAlpha: 0, y: -10, duration: 0.04 }, at)
      }

      /* 01 — sealed */
      tl.to('.j-envelope', { autoAlpha: 1, y: 0, scale: 1, duration: 0.10, ease: 'power3.out' }, 0)
      capIn(0, 0.01)
      capOut(0, 0.14)

      /* 02 — light escapes */
      capIn(1, 0.16)
      capOut(1, 0.33)
      tl.to('.j-flap', { rotationX: -168, duration: 0.16, ease: 'power2.inOut' }, 0.15)
      tl.to('.j-seal', { scale: 1.16, boxShadow: '0 0 26px 6px rgba(255,200,120,0.85)', duration: 0.10 }, 0.15)
      tl.to('.j-ray-1', { autoAlpha: 0.75, scale: 1.0, duration: 0.18, ease: 'power1.in' }, 0.16)
      tl.to('.j-ray-2', { autoAlpha: 0.55, scale: 1.0, duration: 0.20, ease: 'power1.in' }, 0.18)
      tl.to('.j-envelope', { y: -12, scale: 1.05, duration: 0.14 }, 0.18)

      /* 03 — their name */
      tl.to('.j-envelope', { autoAlpha: 0, y: -70, scale: 1.28, duration: 0.12, ease: 'power2.in' }, 0.30)
      capIn(2, 0.34)
      capOut(2, 0.53)
      tl.to('.j-ray-1', { autoAlpha: 1, scale: 1.1, duration: 0.14 }, 0.34)
      tl.to('.j-name', { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 0.14, ease: 'power3.out' }, 0.36)

      /* 04 — memories inside */
      capIn(3, 0.55)
      capOut(3, 0.72)
      tl.to('.j-name', { autoAlpha: 0, y: -70, scale: 0.8, duration: 0.08 }, 0.53)
      tl.to('.j-ray-1', { autoAlpha: 0.8, duration: 0.12 }, 0.54)
      tl.to('.j-card', { autoAlpha: 1, y: 0, scale: 1, duration: 0.12, stagger: 0.035, ease: 'power3.out' }, 0.57)
      tl.to('.j-card', { autoAlpha: 0, y: -46, duration: 0.08, stagger: 0.02 }, 0.72)

      /* 05 — the finale */
      capIn(4, 0.77)
      capOut(4, 0.985)
      tl.to('.j-finale-glow', { autoAlpha: 1, scale: 1, duration: 0.13, ease: 'power2.out' }, 0.75)
      tl.to('.j-ray-2', { autoAlpha: 0.9, scale: 1.25, duration: 0.14 }, 0.75)
      tl.to('.j-name', { autoAlpha: 1, y: 0, scale: 1, duration: 0.13, ease: 'power3.out' }, 0.77)
      tl.to('.j-finale-line', { autoAlpha: 1, y: 0, duration: 0.07 }, 0.85)

      document.querySelectorAll<HTMLElement>('.j-spark').forEach((el, i) => {
        const dx = parseFloat(el.dataset.dx ?? '0')
        const dy = parseFloat(el.dataset.dy ?? '0')
        tl.fromTo(
          el,
          { x: 0, y: 0, scale: 0, autoAlpha: 0 },
          { x: dx, y: dy, scale: 1, autoAlpha: 1, duration: 0.10, ease: 'power2.out' },
          0.78 + prng(i) * 0.05,
        )
      })

      /* settle: soften the bloom so it hands over quietly to the listings */
      tl.to('.j-finale-glow', { autoAlpha: 0.72, duration: 0.05 }, 0.95)
      tl.to('.j-rail-fill', { scaleY: 1, ease: 'none', duration: 1 }, 0)
    }, rootRef)

    return () => ctx.revert()
  }, [reduced])

  if (reduced) {
    return (
      <section className="journey journey--static" id="journey" aria-label="What it feels like to open an experience">
        <div className="wrap">
          <p className="eyebrow">Open the surprise</p>
          <h2 className="display-2 j-static-title">From sealed to smiling, in five quiet moments.</h2>
          <ol className="j-static-list">
            {chapters.map((c) => (
              <li key={c.n}>
                <span className="j-static-n">{c.n}</span>
                <div>
                  <h3 className="display-3">{c.title}</h3>
                  <p className="lead">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  const sparks = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2 + prng(i) * 0.5
    const dist = 150 + prng(i + 50) * 190
    return {
      dx: Math.round(Math.cos(angle) * dist),
      dy: Math.round(Math.sin(angle) * dist * 0.82),
      size: 5 + Math.round(prng(i + 90) * 6),
      tone: i % 3,
    }
  })

  return (
    <section ref={rootRef} className="journey" id="journey" aria-label="What it feels like to open an experience">
      <div className="journey-sticky">
        <div className="journey-bg" aria-hidden="true" />
        <p className="j-label">The unboxing — scroll slowly</p>

        <div className="j-caps" aria-live="off">
          {chapters.map((c, i) => (
            <div className="j-cap" data-i={i} key={c.n}>
              <span className="j-cap-n">{c.n}</span>
              <h2 className="j-cap-title">{c.title}</h2>
              <p className="j-cap-text">{c.text}</p>
            </div>
          ))}
        </div>

        <div className="j-stage">
          <div className="j-ray j-ray-1" aria-hidden="true" />
          <div className="j-ray j-ray-2" aria-hidden="true" />

          <div className="j-envelope" aria-hidden="true">
            <svg className="j-env-svg" viewBox="0 0 240 178" width="100%" height="100%">
              <defs>
                <linearGradient id="jBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff8ee" />
                  <stop offset="1" stopColor="#f0d3b8" />
                </linearGradient>
                <radialGradient id="jShade" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0" stopColor="rgba(80,30,30,0.32)" />
                  <stop offset="1" stopColor="rgba(80,30,30,0)" />
                </radialGradient>
              </defs>
              <ellipse cx="120" cy="170" rx="104" ry="14" fill="url(#jShade)" />
              <rect x="20" y="40" width="200" height="122" rx="14" fill="url(#jBody)" />
              <rect x="20" y="40" width="200" height="122" rx="14" fill="none" stroke="rgba(120,60,50,0.14)" />
              <path d="M24 54 L120 118 L216 54" fill="none" stroke="rgba(140,80,60,0.2)" strokeWidth="1.6" />
              <path d="M24 158 L94 100 M216 158 L146 100" stroke="rgba(140,80,60,0.14)" strokeWidth="1.6" />
            </svg>
            <div className="j-flap">
              <div className="j-seal">
                <svg viewBox="0 0 24 24" width="58%" height="58%" fill="none">
                  <path
                    d="M12 20.5C5.6 16 2.5 12.6 2.5 8.9 2.5 6 4.7 4 7.5 4c1.9 0 3.6 1 4.5 2.6C13.4 5 15.1 4 17 4c2.8 0 5 2 5 4.9 0 3.7-3.1 7.1-10 11.6Z"
                    fill="#6d3410"
                    fillOpacity="0.82"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="j-name" aria-hidden="true">
            {displayName}
          </div>

          <div className="j-cards" aria-hidden="true">
            <div className="j-card-wrap j-card-wrap--l">
              <article className="j-card j-card-photo">
                <div className="j-photo-art">
                  <span className="j-photo-sun" />
                  <span className="j-photo-hill j-photo-hill-a" />
                  <span className="j-photo-hill j-photo-hill-b" />
                </div>
                <p className="j-card-cap">that Sunday, in the sun</p>
                <span className="j-card-tag">A photo</span>
              </article>
            </div>
            <div className="j-card-wrap j-card-wrap--r">
              <article className="j-card j-card-song">
                <span className="j-card-tag">Our song</span>
                <div className="j-player">
                  <span className="j-play">
                    <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
                      <path d="M1 1.2v9.6L9.4 6 1 1.2Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="j-wave">
                    {[5, 10, 7, 13, 9, 15, 6, 12, 8, 14, 7, 10].map((h, i) => (
                      <i key={i} style={{ height: `${h}px` }} />
                    ))}
                  </span>
                </div>
                <p className="j-card-cap">the one that's ours</p>
              </article>
            </div>
            <div className="j-card-wrap j-card-wrap--c">
              <article className="j-card j-card-note">
                <span className="j-card-tag">A note</span>
                <p className="j-note-text">
                  You make ordinary days feel like celebrations.
                </p>
                <p className="j-note-sign">— always, me</p>
              </article>
            </div>
          </div>

          <div className="j-finale-glow" aria-hidden="true" />
          <div className="j-sparks" aria-hidden="true">
            {sparks.map((s, i) => (
              <span
                key={i}
                className={`j-spark j-spark-${s.tone + 1}`}
                data-dx={s.dx}
                data-dy={s.dy}
                style={{ width: s.size, height: s.size }}
              />
            ))}
          </div>

          <p className="j-finale-line">A little world, made only for {displayName}.</p>
        </div>

        <div className="j-rail" aria-hidden="true">
          <span className="j-rail-track">
            <span className="j-rail-fill" />
          </span>
          <span className="j-rail-label">01 — 05</span>
        </div>
      </div>
    </section>
  )
}
