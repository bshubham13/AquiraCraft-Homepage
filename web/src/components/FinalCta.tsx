import { useState } from 'react'
import SparkDust from './SparkDust'
import './finalcta.css'

function prng(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const sparks = Array.from({ length: 18 }, (_, i) => ({
  left: 50 + (prng(i + 3) - 0.5) * 28,
  drift: (prng(i + 21) - 0.5) * 90,
  rise: 90 + prng(i + 41) * 150,
  delay: prng(i + 61) * 0.5,
  size: 3 + Math.round(prng(i + 81) * 4),
  tone: i % 3,
}))

export default function FinalCta({ reduced }: { reduced: boolean }) {
  const [wave, setWave] = useState(0)

  return (
    <section className="final-cta" aria-labelledby="final-title">
      {!reduced && <SparkDust preset="dark" count={54} reduced={reduced} className="final-dust" />}

      <div className="wrap final-inner">
        <button
          type="button"
          className={`lantern ${wave > 0 ? 'is-lit' : ''}`}
          onClick={() => setWave((w) => w + 1)}
          aria-label="Light the lantern"
        >
          <span className="lantern-halo" aria-hidden="true" />
          <svg className="lantern-svg" viewBox="0 0 120 200" aria-hidden="true">
            <defs>
              <radialGradient id="flameGrad" cx="0.5" cy="0.62" r="0.55">
                <stop offset="0" stopColor="#fff6d8" />
                <stop offset="0.45" stopColor="#ffc46a" />
                <stop offset="1" stopColor="#e2662c" stopOpacity="0.9" />
              </radialGradient>
              <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffe3b0" stopOpacity="0.95" />
                <stop offset="0.55" stopColor="#ffb25e" stopOpacity="0.72" />
                <stop offset="1" stopColor="#c4452f" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <path d="M44 30c0-14 7-24 16-24s16 10 16 24" fill="none" stroke="#f2cf88" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
            <rect x="36" y="28" width="48" height="10" rx="5" fill="#3a1526" stroke="#f2cf88" strokeOpacity="0.45" />
            <path
              d="M36 38h48l10 96c1 10-6 16-15 16H41c-9 0-16-6-15-16l10-96Z"
              fill="url(#glassGrad)"
            />
            <path
              d="M36 38h48l10 96c1 10-6 16-15 16H41c-9 0-16-6-15-16l10-96Z"
              fill="none"
              stroke="#ffe9c4"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <path d="M52 40c-2 30-3 70 0 108M68 40c2 30 3 70 0 108" stroke="#7a2a1a" strokeOpacity="0.22" fill="none" />
            <path className="lantern-flame" d="M60 78c9 14 15 22 15 33a15 15 0 1 1-30 0c0-11 6-19 15-33Z" fill="url(#flameGrad)" />
            <rect x="34" y="150" width="52" height="10" rx="5" fill="#3a1526" stroke="#f2cf88" strokeOpacity="0.4" />
            <path d="M60 160v22" stroke="#f2cf88" strokeOpacity="0.5" strokeWidth="1.6" />
            <circle cx="60" cy="188" r="5" fill="#f2cf88" fillOpacity="0.75" />
          </svg>
          {wave > 0 && (
            <span className="lantern-sparks" key={wave} aria-hidden="true">
              {sparks.map((s, i) => (
                <i
                  key={i}
                  className={`ls ls-${s.tone + 1}`}
                  style={{
                    left: `${s.left}%`,
                    width: s.size,
                    height: s.size,
                    ['--drift' as string]: `${s.drift}px`,
                    ['--rise' as string]: `${s.rise}px`,
                    animationDelay: `${s.delay}s`,
                  }}
                />
              ))}
            </span>
          )}
        </button>

        <h2 id="final-title" className="display-2 final-title">
          Light one for <br />
          <em className="serif-it">someone you love.</em>
        </h2>
        <p className="final-sub">
          Tell us who they are and what you want them to feel. We craft the rest — by hand, with care.
        </p>
        <a className="btn btn-cream final-btn" href="#studio">
          Create a surprise
          <svg className="arrow" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
            <path d="M2.5 7.5h9M8 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <p className="final-hint">Tap the lantern for a little light</p>
      </div>
    </section>
  )
}
