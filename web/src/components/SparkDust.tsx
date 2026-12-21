import { useEffect, useRef } from 'react'
import { SparkEngine, type Preset } from '../lib/sparkEngine'

type SparkDustProps = {
  preset?: Preset
  count?: number
  className?: string
  reduced: boolean
}

/** Ambient drifting sparks behind a section (paused for reduced motion). */
export default function SparkDust({ preset = 'light', count = 40, className = '', reduced }: SparkDustProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    let engine: SparkEngine | null = null
    try {
      engine = new SparkEngine(canvas, { preset, count })
    } catch {
      engine = null
    }
    return () => engine?.destroy()
  }, [preset, count, reduced])

  return (
    <div className={`dust-layer ${className}`} aria-hidden="true">
      {!reduced && <canvas ref={canvasRef} />}
    </div>
  )
}
