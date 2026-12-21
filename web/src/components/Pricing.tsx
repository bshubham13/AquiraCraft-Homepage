import { packages, pricingNotes, site } from '../data/site'
import Reveal from './Reveal'
import './sections.css'

export default function Pricing() {
  return (
    <section id="pricing" className="section pricing">
      <div className="wrap">
        <Reveal className="pricing-head">
          <p className="eyebrow">Pricing</p>
          <h2 className="display-2">
            Simple, transparent, <em className="serif-it">no surprises.</em>
          </h2>
          <p className="lead">
            One price per experience — everything listed is included. You always see the full amount
            before you pay.
          </p>
        </Reveal>

        <div className="pricing-grid">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={i * 70} className="price-card glass">
              <div className="price-top">
                <h3 className="price-name">{p.name}</h3>
                <p className="price-blurb">{p.blurb}</p>
              </div>

              <div className="price-row">
                <span className="price-amount">{p.price}</span>
                <span className="price-note">{p.priceNote}</span>
              </div>

              <ul className="price-list">
                {p.includes.map((item) => (
                  <li key={item}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path
                        d="M2.4 7.4 5.6 10.4 11.6 3.8"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <a className="btn btn-primary price-cta" href={p.cta.href}>
                {p.cta.label}
                <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 7h8.6M7.4 3.4 11 7l-3.6 3.6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="price-notes" delay={60}>
          <ul className="price-facts">
            {pricingNotes.map((n) => (
              <li key={n}>
                <span className="price-fact-dot" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
          <p className="price-foot">
            Final prices are being confirmed — you will always see the exact amount before you pay
            anything.
          </p>
        </Reveal>

        <Reveal className="price-custom glass" delay={80}>
          <div>
            <h3 className="display-3">Something bigger — two occasions, one story?</h3>
            <p>
              Tell us what you have in mind. We take on a small number of custom celebrations each
              month.
            </p>
          </div>
          <a
            className="btn btn-ghost"
            href={`mailto:${site.email}?subject=${encodeURIComponent('A custom AquiraCraft celebration')}`}
          >
            Write to us
            <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2.5 7h8.6M7.4 3.4 11 7l-3.6 3.6"
                stroke="currentColor"
                strokeWidth="1.5"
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
