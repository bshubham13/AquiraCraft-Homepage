import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SilkBackground from './SilkBackground'
import PhoneDemo from './PhoneDemo'
import Magnetic from './Magnetic'
import SparkDust from './SparkDust'
import { scrollToHash } from '../hooks/useLenis'
import './hero.css'

gsap.registerPlugin(ScrollTrigger)

type HeroProps = {
  name: string
  demoName: string
  nameTick: number
  onNameChange: (v: string) => void
  reduced: boolean
}

export default function Hero({ name, demoName, nameTick, onNameChange, reduced }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const rigRef = useRef<HTMLDivElement>(null)
  const quickRef = useRef<{ rx: gsap.QuickToFunc; ry: gsap.QuickToFunc } | null>(null)

  /* ---------- entrance choreography + scroll parallax ---------- */
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.08 })
      tl.fromTo('.hero-eyebrow', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8 })
        .fromTo('.hero-title', { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.15 }, '-=0.55')
        .fromTo('.hero-sub', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9 }, '-=0.8')
        .fromTo('.hero-pill', { autoAlpha: 0, y: 18, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9 }, '-=0.7')
        .fromTo('.hero-pill-hint', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, '-=0.5')
        .fromTo('.hero-ctas', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, '-=0.6')
        .fromTo('.hero-facts', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, '-=0.55')
        .fromTo(
          '.phone-rig',
          { autoAlpha: 0, y: 56, scale: 0.94, rotationY: -9 },
          { autoAlpha: 1, y: 0, scale: 1, rotationY: 0, duration: 1.35 },
          0.22,
        )
      tl.fromTo('.chip', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, '-=0.55')

      gsap.to('.hero-stage', {
        y: -46,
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
        rx: gsap.quickTo(rig, 'rotationX', { duration: 0.7, ease: 'power3' }),
        ry: gsap.quickTo(rig, 'rotationY', { duration: 0.7, ease: 'power3' }),
      }
    }
    const r = stage.getBoundingClientRect()
    const px = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)))
    const py = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)))
    quickRef.current.ry(px * 6)
    quickRef.current.rx(py * -5)
  }

  const onStageLeave = () => {
    quickRef.current?.rx(0)
    quickRef.current?.ry(0)
  }

  const shownName = demoName.trim() || 'Aanya'

  return (
    <section ref={rootRef} className="hero" id="top">
      <SilkBackground className="hero-silk" />
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />
      {!reduced && (
        <div className="hero-dust">
          <SparkDust preset="light" count={40} reduced={reduced} />
        </div>
      )}

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow glass">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            Interactive celebration experiences
          </p>

          <h1 className="display-1 hero-title">
            A celebration they can <em className="serif-it hero-em">open</em>, not just receive.
          </h1>

          <p className="lead hero-sub">
            We craft a personal, cinematic web experience for someone you love. One private link — they
            open it, explore it, and remember it.
          </p>

          <form
            className="hero-pill glass"
            onSubmit={(e) => {
              e.preventDefault()
              scrollToHash('#studio')
            }}
          >
            <svg className="hero-pill-spark" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M9 0.8c.5 4.3 3.9 7.7 8.2 8.2-4.3.5-7.7 3.9-8.2 8.2C8.5 12.3 5.1 8.9.8 8.4 5.1 7.9 8.5 4.5 9 .8Z"
                fill="currentColor"
              />
            </svg>
            <label htmlFor="hero-name" className="sr-only">
              Who is this for?
            </label>
            <input
              id="hero-name"
              className="hero-pill-input"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Who is this for?"
              maxLength={18}
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" className="hero-pill-go" aria-label="See their preview">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2.5 8h10M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
          <p className="hero-pill-hint">Type a name — watch the sparks spell it.</p>

          <div className="hero-ctas">
            <Magnetic>
              <a className="btn btn-primary" href="#studio">
                Create theirs — see a live preview
                <svg className="arrow" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                  <path d="M2.5 7.5h9M8 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </Magnetic>
            <a className="link-quiet" href="#experiences">
              Explore experiences
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M6 2v8M2.5 6.5L6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <ul className="hero-facts">
            <li>One private link</li>
            <li>Opens in any browser</li>
            <li>Crafted by hand</li>
          </ul>
        </div>

        <div className="hero-stage" ref={stageRef} onPointerMove={onStageMove} onPointerLeave={onStageLeave}>
          <div className="hero-orbit" aria-hidden="true" />
          <div className="phone-rig" ref={rigRef}>
            <div className="phone">
              <div className="phone-inner">
                <PhoneDemo name={demoName} nameTick={nameTick} reduced={reduced} />
              </div>
            </div>
            <div className="chip chip-live glass">
              <span className="chip-dot" aria-hidden="true" />
              Live preview
            </div>
            <div className="chip chip-name glass">
              Made for <strong>{shownName}</strong>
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
