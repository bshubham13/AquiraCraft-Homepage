import { useMemo, useState } from 'react'
import { studioDefaults, studioThemes } from '../data/site'
import Reveal from './Reveal'
import './sections.css'

type StudioProps = {
  name: string
  onNameChange: (v: string) => void
}

function formatDate(iso: string) {
  const parts = iso.split('-').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return ''
  const d = new Date(parts[0], parts[1] - 1, parts[2])
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })
}

export default function Studio({ name, onNameChange }: StudioProps) {
  const [date, setDate] = useState(studioDefaults.date)
  const [message, setMessage] = useState(studioDefaults.message)
  const [themeId, setThemeId] = useState(studioThemes[0].id)

  const theme = studioThemes.find((t) => t.id === themeId) ?? studioThemes[0]
  const displayName = name.trim().slice(0, 18) || studioDefaults.name
  const dateLabel = useMemo(() => formatDate(date), [date])

  return (
    <section id="studio" className="section studio">
      <div className="wrap">
        <Reveal className="studio-head">
          <p className="eyebrow">Personalization studio</p>
          <h2 className="display-2">
            See their name <em className="serif-it">before you send it.</em>
          </h2>
          <p className="lead">
            Try it right here. Change the name, pick a date, write a line — the opening scene of their
            experience updates as you type.
          </p>
        </Reveal>

        <div className="studio-grid">
          <Reveal className="studio-form glass">
            <div className="field">
              <label htmlFor="studio-name">Their name</label>
              <input
                id="studio-name"
                type="text"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="e.g. Aanya"
                maxLength={18}
                autoComplete="off"
                spellCheck={false}
              />
            </div>

            <div className="field">
              <label htmlFor="studio-date">The occasion</label>
              <input id="studio-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>

            <div className="field">
              <label htmlFor="studio-message">Your message</label>
              <textarea
                id="studio-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, 140))}
                placeholder="A line only you could write…"
              />
              <span className="field-count">{message.length}/140</span>
            </div>

            <fieldset className="field field-theme">
              <legend>Theme colour</legend>
              <div className="swatches" role="radiogroup" aria-label="Theme colour">
                {studioThemes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={themeId === t.id}
                    className={`swatch ${themeId === t.id ? 'is-on' : ''}`}
                    onClick={() => setThemeId(t.id)}
                    style={{ ['--sw' as string]: t.color, ['--swg' as string]: t.glow }}
                  >
                    <span className="swatch-dot" aria-hidden="true" />
                    <span className="swatch-label">{t.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <p className="studio-note">
              A live preview of how their experience begins. Photos, music and the finale are added by
              hand afterwards.
            </p>
          </Reveal>

          <Reveal className="studio-preview" delay={80}>
            <div className="studio-stage">
              <div className="studio-halo" aria-hidden="true" />
              <div className="phone studio-phone">
                <div className="phone-inner">
                  <div
                    className="studio-screen"
                    style={{ ['--accent' as string]: theme.color, ['--glow' as string]: theme.glow }}
                  >
                    <div className="studio-status" aria-hidden="true">
                      <span>Preview</span>
                    </div>
                    <div className="studio-island" aria-hidden="true" />
                    <div className="studio-screen-glow" aria-hidden="true" />
                    <div className="studio-content" aria-live="polite">
                      <span className="studio-eyebrow">A little something for</span>
                      <span className="studio-name">{displayName}</span>
                      {dateLabel && <span className="studio-date">{dateLabel}</span>}
                      <span className="studio-rule" aria-hidden="true" />
                      <p className="studio-msg">“{message.trim() || 'Your message appears here…'}”</p>
                      <span className="studio-sign">— with love</span>
                    </div>
                    <div className="studio-seal" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                        <path
                          d="M12 20.5C5.6 16 2.5 12.6 2.5 8.9 2.5 6 4.7 4 7.5 4c1.9 0 3.6 1 4.5 2.6C13.4 5 15.1 4 17 4c2.8 0 5 2 5 4.9 0 3.7-3.1 7.1-10 11.6Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
