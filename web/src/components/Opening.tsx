import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { beats } from '../data/site'
import Reveal from './Reveal'
import './opening.css'

gsap.registerPlugin(ScrollTrigger)

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

/** deterministic sprinkle of sparks for the "light escapes" beat */
function prng(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}
const escapeSparks = Array.from({ length: 18 }, (_, i) => ({
  left: 8 + prng(i + 3) * 84,
  top: 12 + prng(i + 17) * 76,
  size: 2 + Math.round(prng(i + 41) * 4),
  delay: prng(i + 61) * 2.6,
  drift: (prng(i + 81) - 0.5) * 30,
}))

/**
 * The opening — one short three-beat moment (sealed → light → the real product).
 * No pinning, no scroll-jacking: three cards, a gentle camera drift, done.
 */
export default function Opening({ reduced }: { reduced: boolean }) {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.beat-visual').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 26 + i * 6 },
          {
            y: -22 - i * 6,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        )
      })
    }, rootRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="opening" className="section opening" ref={rootRef} aria-labelledby="opening-title">
      <div className="wrap">
        <Reveal className="opening-head">
          <p className="eyebrow">The opening</p>
          <h2 id="opening-title" className="display-2">
            Sealed, then light, <em className="serif-it">then their world.</em>
          </h2>
          <p className="lead">
            Three beats, about twenty seconds. This is what your person actually lives through.
          </p>
        </Reveal>

        <ol className="beats">
          {beats.map((b, i) => (
            <Reveal as="li" key={b.n} delay={i * 70} className={`beat beat--${i + 1}`}>
              <div className="beat-visual">
                {i === 0 && (
                  <div className="beat-art beat-art--envelope" aria-hidden="true">
                    <svg viewBox="0 0 220 160" className="env" fill="none">
                      <defs>
                        <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#fff8ee" />
                          <stop offset="1" stopColor="#f6e3cd" />
                        </linearGradient>
                        <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#fbeedd" />
                          <stop offset="1" stopColor="#efd7be" />
                        </linearGradient>
                        <radialGradient id="envSeal" cx="0.36" cy="0.3" r="0.8">
                          <stop offset="0" stopColor="#ffe6a8" />
                          <stop offset="0.5" stopColor="#d5a044" />
                          <stop offset="1" stopColor="#8f1f3f" />
                        </radialGradient>
                      </defs>
                      <rect x="18" y="30" width="184" height="118" rx="14" fill="url(#envBody)" stroke="#e2c6a6" />
                      <path d="M18 44 110 112 202 44v-2a12 12 0 0 0-12-12H30a12 12 0 0 0-12 12v2Z" fill="url(#envFlap)" stroke="#e2c6a6" />
                      <path d="M18 148 88 96M202 148 132 96" stroke="#e6cdb0" strokeLinecap="round" />
                      <circle cx="110" cy="104" r="21" fill="url(#envSeal)" />
                      <circle cx="110" cy="104" r="21" stroke="#fff3d8" strokeOpacity="0.55" />
                      <path
                        d="M110 93c.5 4.4 3.6 7.5 8 8-4.4.5-7.5 3.6-8 8-.5-4.4-3.6-7.5-8-8 4.4-.5 7.5-3.6 8-8Z"
                        fill="#fff6e0"
                      />
                    </svg>
                    <span className="env-halo" />
                  </div>
                )}

                {i === 1 && (
                  <div className="beat-art beat-art--light" aria-hidden="true">
                    <span className="light-rays" />
                    <span className="light-core" />
                    {escapeSparks.map((s, j) => (
                      <i
                        key={j}
                        className="light-spark"
                        style={{
                          left: `${s.left}%`,
                          top: `${s.top}%`,
                          width: s.size,
                          height: s.size,
                          animationDelay: `${s.delay}s`,
                          ['--sp-drift' as string]: `${s.drift}px`,
                        }}
                      />
                    ))}
                  </div>
                )}

                {i === 2 && (
                  <div className="beat-art beat-art--product">
                    <span className="beat-shot">
                      <img
                        src={asset('shots/birthday-play.webp')}
                        alt="A real birthday world — Balloon Pop — with balloons carrying the letters of a name, live in the product."
                        width={780}
                        height={1496}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="beat-live">
                      <span className="chip-dot" aria-hidden="true" />
                      Live product
                    </span>
                  </div>
                )}
              </div>

              <div className="beat-copy">
                <div className="beat-top">
                  <span className="beat-n">{b.n}</span>
                  <span className="beat-tag">{b.tag}</span>
                </div>
                <h3 className="display-3">{b.title}</h3>
                <p>{b.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
