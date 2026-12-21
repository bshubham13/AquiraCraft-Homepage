import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Journey from './components/Journey'
import Listings from './components/Listings'
import HowItWorks from './components/HowItWorks'
import Anatomy from './components/Anatomy'
import Studio from './components/Studio'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useLenis } from './hooks/useLenis'

export default function App() {
  const reduced = useReducedMotion()
  useLenis(!reduced)

  const [name, setName] = useState('')
  const [demoName, setDemoName] = useState('')
  const [nameTick, setNameTick] = useState(0)

  /* debounce the hero name so the sparks spell it once the visitor pauses */
  useEffect(() => {
    const t = window.setTimeout(() => {
      setDemoName(name)
      if (name.trim()) setNameTick((n) => n + 1)
    }, 320)
    return () => window.clearTimeout(t)
  }, [name])

  return (
    <>
      <Nav />
      <main>
        <Hero
          name={name}
          demoName={demoName}
          nameTick={nameTick}
          onNameChange={setName}
          reduced={reduced}
        />
        <Journey name={demoName} reduced={reduced} />
        <Listings />
        <HowItWorks />
        <Anatomy />
        <Studio name={name} onNameChange={setName} />
        <Pricing />
        <Faq />
        <FinalCta reduced={reduced} />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
