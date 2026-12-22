import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { nav, site, mailto, subjects } from '../data/site'
import { getLenis, scrollToHash } from '../hooks/useLenis'
import './nav.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  /* Close the sheet first, then scroll once Lenis has been restarted. */
  const goFromSheet = (e: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    window.setTimeout(() => scrollToHash(href), 70)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const lenis = getLenis()
    if (open) {
      lenis?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap">
        <nav className="nav-bar glass" aria-label="Primary">
          <a className="nav-brand" href="#top" aria-label="AquiraCraft — back to top">
            <span className="nav-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none">
                <path
                  d="M12 1.6c.6 5.3 4.5 9.2 9.8 9.8-5.3.6-9.2 4.5-9.8 9.8-.6-5.3-4.5-9.2-9.8-9.8 5.3-.6 9.2-4.5 9.8-9.8Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="nav-word">
              Aquira<em>Craft</em>
            </span>
          </a>

          <ul className="nav-links">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <a className="nav-cta" href={mailto(subjects.general)}>
              Create a surprise
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 10 10 2M4.2 2H10v5.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <button
              type="button"
              className={`nav-burger ${open ? 'is-open' : ''}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div className="nav-sheet" id="mobile-menu">
          <nav aria-label="Mobile">
            <ul className="nav-sheet-links">
              {nav.map((item, i) => (
                <li key={item.href} style={{ transitionDelay: `${60 + i * 50}ms` }}>
                  <a href={item.href} onClick={(e) => goFromSheet(e, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary nav-sheet-cta" href={mailto(subjects.general)} onClick={() => setOpen(false)}>
              Create a surprise
              <svg className="arrow" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                <path d="M2.5 7.5h9M8 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <p className="nav-sheet-note">
              A question first? <a href={mailto(subjects.question)}>{site.email}</a>
            </p>
          </nav>
        </div>
      )}
    </header>
  )
}
