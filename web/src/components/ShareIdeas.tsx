import { ideaBody, ideas, mailto, subjects } from '../data/site'
import Reveal from './Reveal'
import './ideas.css'

export default function ShareIdeas() {
  return (
    <section id="ideas" className="section ideas" aria-labelledby="ideas-title">
      <div className="wrap">
        <Reveal className="ideas-card glass">
          <span className="ideas-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M12 2.4c.5 4.6 3.9 8 8.6 8.6-4.7.5-8.1 3.9-8.6 8.6-.5-4.7-3.9-8.1-8.6-8.6 4.7-.6 8.1-4 8.6-8.6Z"
                fill="currentColor"
              />
              <path d="M19.4 17.2v3.4M17.7 19h3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
          <p className="eyebrow ideas-eyebrow">{ideas.eyebrow}</p>
          <h2 id="ideas-title" className="display-2 ideas-title">
            {ideas.title}
          </h2>
          <p className="ideas-line">{ideas.line}</p>
          <a className="btn btn-primary ideas-btn" href={mailto(subjects.idea, ideaBody)}>
            {ideas.cta}
            <svg className="arrow" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <path d="M2.5 7.5h9M8 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
