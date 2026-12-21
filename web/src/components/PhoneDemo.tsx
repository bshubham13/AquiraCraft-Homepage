import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SparkEngine } from '../lib/sparkEngine'
import './phone.css'

type Phase = 'sealed' | 'reveal' | 'heart' | 'finale'

type PhoneDemoProps = {
  /** Debounced name coming from the hero input / studio. */
  name: string
  /** Bumped every time the debounced name changes — triggers the spark preview. */
  nameTick: number
  reduced: boolean
}

const FALLBACK_NAME = 'Aanya'

export default function PhoneDemo({ name, nameTick, reduced }: PhoneDemoProps) {
  const displayName = name.trim().slice(0, 18) || FALLBACK_NAME
  const nameRef = useRef(displayName)
  nameRef.current = displayName

  const screenRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nameElRef = useRef<HTMLDivElement>(null)
  const engineRef = useRef<SparkEngine | null>(null)

  const [phase, setPhase] = useState<Phase>('sealed')
  const phaseRef = useRef<Phase>('sealed')
  const [showName, setShowName] = useState(false)
  const showNameRef = useRef(false)
  showNameRef.current = showName
  const [preview, setPreview] = useState(false)
  const [flash, setFlash] = useState(false)

  const timers = useRef<number[]>([])
  const previewTimer = useRef(0)

  const setPhaseBoth = useCallback((p: Phase) => {
    phaseRef.current = p
    setPhase(p)
  }, [])

  const clearTimers = useCallback(() => {
    for (const t of timers.current) window.clearTimeout(t)
    timers.current = []
  }, [])

  /** Fit the big serif name inside the phone screen (keeps 390px phones readable). */
  const fitName = useCallback(() => {
    const el = nameElRef.current
    const screen = screenRef.current
    if (!el || !screen) return
    const maxW = screen.clientWidth * 0.86
    const base = Math.min(66, Math.max(38, screen.clientWidth * 0.215))
    el.style.fontSize = `${base}px`
    const w = el.scrollWidth
    if (w > maxW) el.style.fontSize = `${Math.max(22, base * (maxW / w))}px`
  }, [])

  /** Where the name sits inside the screen, in CSS px — used to shape particles. */
  const measureName = useCallback(() => {
    const screen = screenRef.current
    const el = nameElRef.current
    if (!screen || !el) return null
    const sr = screen.getBoundingClientRect()
    const er = el.getBoundingClientRect()
    const fontSize = parseFloat(window.getComputedStyle(el).fontSize) || 56
    return {
      cx: er.left - sr.left + er.width / 2,
      cy: er.top - sr.top + er.height / 2,
      fontSize,
    }
  }, [])

  const formName = useCallback(() => {
    const eng = engineRef.current
    const layout = measureName()
    if (eng && layout) eng.formText(nameRef.current, layout)
  }, [measureName])

  const formHeart = useCallback(() => {
    const eng = engineRef.current
    const screen = screenRef.current
    if (!eng || !screen) return
    eng.formHeart({ cx: screen.clientWidth / 2, cy: screen.clientHeight * 0.37, half: screen.clientWidth * 0.25 })
  }, [])

  /* ---------- engine lifecycle ---------- */
  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    let engine: SparkEngine | null = null
    try {
      engine = new SparkEngine(canvas, { preset: 'dark', count: 150 })
    } catch {
      engine = null
    }
    engineRef.current = engine
    return () => {
      engine?.destroy()
      engineRef.current = null
    }
  }, [reduced])

  /* ---------- fit name on mount / resize / name change ---------- */
  useLayoutEffect(() => {
    fitName()
    if (phaseRef.current === 'reveal' && showName) formName()
  }, [displayName, showName, fitName, formName])

  useEffect(() => {
    const screen = screenRef.current
    if (!screen) return
    const ro = new ResizeObserver(() => {
      fitName()
      if (phaseRef.current === 'reveal' && showNameRef.current) formName()
    })
    ro.observe(screen)
    return () => ro.disconnect()
  }, [fitName, formName])

  /* ---------- the 5-second personalization moment ---------- */
  useEffect(() => {
    if (!nameTick) return
    fitName()
    const eng = engineRef.current
    const p = phaseRef.current

    if (p === 'sealed') {
      if (reduced) return
      setPreview(true)
      formName()
      window.clearTimeout(previewTimer.current)
      previewTimer.current = window.setTimeout(() => {
        setPreview(false)
        if (phaseRef.current === 'sealed') engineRef.current?.drift(150)
      }, 2300)
    } else if (p === 'reveal' && eng) {
      formName()
    }
  }, [nameTick, reduced, fitName, formName])

  /* ---------- open the surprise ---------- */
  const open = useCallback(() => {
    if (phaseRef.current !== 'sealed') return
    clearTimers()
    const eng = engineRef.current
    const screen = screenRef.current

    if (reduced || !eng || !screen) {
      setPhaseBoth('finale')
      setShowName(true)
      return
    }

    setPreview(false)
    window.clearTimeout(previewTimer.current)

    setFlash(true)
    setPhaseBoth('reveal')
    setShowName(false)

    const w = screen.clientWidth
    const h = screen.clientHeight

    eng.burst(w / 2, h * 0.44, 1.15)

    timers.current.push(
      window.setTimeout(() => setFlash(false), 900),
      window.setTimeout(() => {
        setShowName(true)
        formName()
      }, 520),
      window.setTimeout(() => {
        setShowName(false)
        setPhaseBoth('heart')
        formHeart()
      }, 3000),
      window.setTimeout(() => {
        setPhaseBoth('finale')
      }, 4900),
    )
  }, [clearTimers, formHeart, formName, reduced, setPhaseBoth])

  const reset = useCallback(() => {
    clearTimers()
    setFlash(false)
    setShowName(false)
    setPreview(false)
    setPhaseBoth('sealed')
    engineRef.current?.drift(150)
  }, [clearTimers, setPhaseBoth])

  useEffect(
    () => () => {
      clearTimers()
      window.clearTimeout(previewTimer.current)
    },
    [clearTimers],
  )

  const nameVisible = showName || (preview && phase === 'sealed')
  const eyebrow = phase === 'sealed' ? 'a little something for' : 'Happy birthday,'

  return (
    <div
      ref={screenRef}
      className={[
        'demo',
        `demo--${phase}`,
        nameVisible ? 'is-name' : '',
        flash ? 'is-flash' : '',
        preview && phase === 'sealed' ? 'is-preview' : '',
      ].join(' ')}
      onClick={phase === 'sealed' ? open : undefined}
      role={phase === 'sealed' ? 'button' : undefined}
      tabIndex={phase === 'sealed' ? 0 : undefined}
      aria-label={phase === 'sealed' ? 'Open the birthday surprise preview' : undefined}
      onKeyDown={(e) => {
        if (phase === 'sealed' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          open()
        }
      }}
    >
      {/* status bar */}
      <div className="demo-status" aria-hidden="true">
        <span>9:41</span>
        <span className="demo-status-icons">
          <svg width="15" height="10" viewBox="0 0 15 10" fill="none">
            <rect x="0" y="6" width="2.4" height="4" rx="0.8" fill="currentColor" />
            <rect x="3.6" y="4" width="2.4" height="6" rx="0.8" fill="currentColor" />
            <rect x="7.2" y="2" width="2.4" height="8" rx="0.8" fill="currentColor" />
            <rect x="10.8" y="0" width="2.4" height="10" rx="0.8" fill="currentColor" />
          </svg>
          <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
            <rect x="0.5" y="0.5" width="16" height="9" rx="2.6" stroke="currentColor" strokeOpacity="0.5" />
            <rect x="2" y="2" width="11" height="6" rx="1.4" fill="currentColor" />
            <rect x="18" y="3.2" width="2" height="3.6" rx="1" fill="currentColor" fillOpacity="0.5" />
          </svg>
        </span>
      </div>
      <div className="demo-island" aria-hidden="true" />

      {/* sparks */}
      {!reduced && <canvas ref={canvasRef} className="demo-canvas" aria-hidden="true" />}
      {reduced && (
        <div className="demo-static-glow" aria-hidden="true">
          {phase !== 'sealed' && (
            <svg viewBox="0 0 32 29" width="120" className="demo-static-heart">
              <path
                d="M16 28S1.5 19.6 1.5 10.4C1.5 4.8 6 1 10.6 1 13.4 1 15.2 2.6 16 4.4 16.8 2.6 18.6 1 21.4 1 26 1 30.5 4.8 30.5 10.4 30.5 19.6 16 28 16 28Z"
                fill="none"
                stroke="#f2cf88"
                strokeWidth="1.4"
              />
            </svg>
          )}
        </div>
      )}
      <div className="demo-flash" aria-hidden="true" />
      <div className="demo-vignette" aria-hidden="true" />

      {/* sealed envelope */}
      <div className="demo-sealed">
        <p className="demo-sealed-kicker">A little something</p>
        <div className="demo-envelope" aria-hidden="true">
          <svg viewBox="0 0 220 160" width="100%" height="100%">
            <defs>
              <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff8ee" />
                <stop offset="1" stopColor="#f2d6bd" />
              </linearGradient>
              <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fffcf6" />
                <stop offset="1" stopColor="#f4d7bd" />
              </linearGradient>
              <radialGradient id="envSeal" cx="0.35" cy="0.3" r="0.85">
                <stop offset="0" stopColor="#ffe9ae" />
                <stop offset="0.45" stopColor="#e3a744" />
                <stop offset="1" stopColor="#9a5d1f" />
              </radialGradient>
            </defs>
            <rect x="10" y="26" width="200" height="122" rx="14" fill="url(#envBody)" />
            <rect x="10" y="26" width="200" height="122" rx="14" fill="none" stroke="rgba(120,60,50,0.14)" />
            <path d="M14 40 L110 106 L206 40" fill="none" stroke="rgba(140,80,60,0.22)" strokeWidth="1.6" />
            <path d="M14 144 L84 84 M206 144 L136 84" stroke="rgba(140,80,60,0.16)" strokeWidth="1.6" />
            <path
              d="M10 40 Q10 26 24 26 H196 Q210 26 210 40 L110 106 Z"
              fill="url(#envFlap)"
              stroke="rgba(120,60,50,0.18)"
              strokeWidth="1.4"
            />
            <circle cx="110" cy="96" r="22" fill="url(#envSeal)" className="demo-seal" />
            <circle cx="110" cy="96" r="22" fill="none" stroke="rgba(255,240,200,0.55)" strokeWidth="1" />
            <path
              d="M110 105 C 102.4 99.4, 97.6 95.4, 97.6 90.6 C 97.6 87, 100.2 84.8, 103.4 84.8 C 105.8 84.8, 108.2 86.2, 110 88.4 C 111.8 86.2, 114.2 84.8, 116.6 84.8 C 119.8 84.8, 122.4 87, 122.4 90.6 C 122.4 95.4, 117.6 99.4, 110 105 Z"
              fill="#6d3410"
              fillOpacity="0.82"
            />
          </svg>
        </div>
        <p className="demo-hint">
          <span className="demo-hint-dot" />
          Tap to open
        </p>
      </div>

      {/* the name — HTML text sits over the sparks so the name always reads clearly */}
      <div className="demo-name-wrap" aria-live="polite">
        <span className="demo-name-eyebrow">{eyebrow}</span>
        <div className="demo-name" ref={nameElRef}>
          {displayName}
        </div>
      </div>

      {/* finale */}
      <div className="demo-finale">
        <p className="demo-msg">“You make ordinary days feel like celebrations.”</p>
        <span className="demo-sign">— with love</span>
        <button
          type="button"
          className="demo-again"
          onClick={(e) => {
            e.stopPropagation()
            reset()
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M10.4 6A4.4 4.4 0 1 1 9.1 2.9M9.6 0.9v2.4H7.2"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Open again
        </button>
      </div>
    </div>
  )
}
