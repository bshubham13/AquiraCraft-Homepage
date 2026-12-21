import { footer, site } from '../data/site'
import './footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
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
            <p className="footer-blurb">{footer.blurb}</p>
            <p className="footer-by">
              Crafted by {site.author} · Pune, India
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-h">Explore</span>
            <ul>
              {footer.explore.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <span className="footer-h">Say hello</span>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={site.portfolio} target="_blank" rel="noopener noreferrer">
                  Portfolio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <ul className="footer-policies">
            {footer.policies.map((p) => (
              <li key={p.label}>
                <a href={p.href}>{p.label}</a>
              </li>
            ))}
          </ul>
          <span className="footer-made">Made with intent.</span>
        </div>
      </div>
    </footer>
  )
}
