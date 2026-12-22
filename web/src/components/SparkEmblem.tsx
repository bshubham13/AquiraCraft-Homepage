import { useEffect, useRef } from 'react'
import { SparkEngine } from '../lib/sparkEngine'

/**
 * SparkEmblem — the one signature moment: golden sparks burst out of the lit
 * lantern, then gather into a glowing heart emblem. Decorative only, never a
 * promise of personalised text. Mounted on demand, self-cleaning.
 */
export default function SparkEmblem({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let engine: SparkEngine
    try {
      engine = new SparkEngine(canvas, { preset: 'dark', count: 150 })
    } catch {
      return
    }
    const w = parseFloat(canvas.style.width) || 480
    const h = parseFloat(canvas.style.height) || 460

    // first: a burst out of the lantern …
    engine.burst(w / 2, h * 0.56, 1.5)

    // … then the sparks gather into a heart
    const gather = window.setTimeout(() => {
      engine.formHeart({ cx: w / 2, cy: h * 0.5, half: Math.min(w, h) * 0.27 })
    }, 620)

    return () => {
      window.clearTimeout(gather)
      engine.destroy()
    }
  }, [])

  return (
    <div className={`final-emblem ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
