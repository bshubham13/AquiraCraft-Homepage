import Nav from './components/Nav'
import Hero from './components/Hero'
import Opening from './components/Opening'
import Listings from './components/Listings'
import HowItWorks from './components/HowItWorks'
import Anatomy from './components/Anatomy'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import ShareIdeas from './components/ShareIdeas'
import Footer from './components/Footer'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useLenis } from './hooks/useLenis'

/**
 * AquiraCraft homepage.
 *
 * Everything the visitor can open is real: previews link to the live products,
 * and every "Create" action opens the AquiraCraft inbox with a prefilled subject.
 */
export default function App() {
  const reduced = useReducedMotion()
  useLenis(!reduced)

  return (
    <>
      <Nav />
      <main>
        <Hero reduced={reduced} />
        <Opening reduced={reduced} />
        <Listings />
        <HowItWorks />
        <Anatomy />
        <Pricing />
        <Faq />
        <FinalCta reduced={reduced} />
        <ShareIdeas />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
