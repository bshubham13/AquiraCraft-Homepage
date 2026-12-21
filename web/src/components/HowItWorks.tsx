import { steps } from '../data/site'
import Reveal from './Reveal'
import './sections.css'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section how">
      <div className="wrap">
        <Reveal className="how-head">
          <p className="eyebrow">How it works</p>
          <h2 className="display-2">
            Three quiet steps, <em className="serif-it">one big smile.</em>
          </h2>
        </Reveal>

        <ol className="how-steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="how-step">
              <span className="how-n" aria-hidden="true">
                {s.n}
              </span>
              <h3 className="display-3">{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
