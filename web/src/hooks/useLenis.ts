import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenisInstance: Lenis | null = null

export function getLenis() {
  return lenisInstance
}

/** Smoothly scroll to an in-page hash, falling back to native behaviour. */
export function scrollToHash(hash: string) {
  const el = document.querySelector(hash)
  if (!el) return
  if (lenisInstance) {
    lenisInstance.scrollTo(el as HTMLElement, { offset: -84, duration: 1.35, force: true })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  window.history.replaceState(null, '', hash)
}

/**
 * Buttery smooth scrolling (Lenis) wired into GSAP's ticker + ScrollTrigger,
 * with smooth in-page anchor navigation and a reduced-motion opt-out.
 */
export function useLenis(enabled: boolean) {
  useEffect(() => {
    if (!enabled) {
      lenisInstance = null
      return
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisInstance = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return
      const target = e.target as Element | null
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return
      if (!document.querySelector(hash)) return
      e.preventDefault()
      scrollToHash(hash)
    }
    document.addEventListener('click', onClick)

    // Recalculate once fonts/layout settle.
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600)

    return () => {
      window.clearTimeout(t)
      document.removeEventListener('click', onClick)
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(raf)
      lenis.destroy()
      if (lenisInstance === lenis) lenisInstance = null
    }
  }, [enabled])
}
