/**
 * SparkEngine — a small Canvas 2D particle system.
 *
 * Used for three moments on the page:
 *  - ambient golden dust (drift)
 *  - a name written in sparks (formText)
 *  - a heart made of sparks (formHeart)
 *
 * Coordinates are CSS pixels; the canvas is scaled by DPR (capped at 2).
 */

export type TextLayout = {
  cx: number
  cy: number
  fontSize: number
  weight?: number
}

export type Preset = 'dark' | 'light'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  hx: number
  hy: number
  size: number
  color: number
  phase: number
  speed: number
  delayUntil: number
  free: boolean
}

const PALETTES: Record<Preset, [number, number, number][]> = {
  dark: [
    [255, 210, 130], // gold
    [255, 142, 166], // rose
    [255, 243, 224], // cream
    [255, 186, 92], // deep gold
  ],
  light: [
    [194, 87, 58], // terracotta
    [213, 160, 68], // gold
    [190, 42, 85], // rose
    [232, 146, 96], // apricot
  ],
}

function makeSprite(rgb: [number, number, number]): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = 48
  c.height = 48
  const ctx = c.getContext('2d')
  if (!ctx) return c
  const [r, g, b] = rgb
  const grad = ctx.createRadialGradient(24, 24, 0, 24, 24, 24)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.16, `rgba(${r},${g},${b},1)`)
  grad.addColorStop(0.42, `rgba(${r},${g},${b},0.5)`)
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 48, 48)
  return c
}

function rand(a: number, b: number) {
  return a + Math.random() * (b - a)
}

export class SparkEngine {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private w = 0
  private h = 0
  private dpr = 1
  private particles: Particle[] = []
  private sprites: HTMLCanvasElement[] = []
  private palette: [number, number, number][]
  private mode: 'drift' | 'text' | 'heart' = 'drift'
  private baseCount: number
  private jitter = 1.1
  private raf = 0
  private last = 0
  private t0 = performance.now()
  private addBlend: boolean
  private visible = true
  private destroyed = false
  private ro?: ResizeObserver
  private io?: IntersectionObserver
  private lastText: { text: string; layout: TextLayout } | null = null
  private heartOpts: { cx: number; cy: number; half: number } | null = null

  constructor(
    canvas: HTMLCanvasElement,
    opts: { preset?: Preset; count?: number } = {},
  ) {
    const preset = opts.preset ?? 'dark'
    this.canvas = canvas
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas 2D not available')
    this.ctx = ctx
    this.palette = PALETTES[preset]
    this.addBlend = preset === 'dark'
    this.baseCount = opts.count ?? (preset === 'dark' ? 150 : 46)
    this.sprites = this.palette.map(makeSprite)
    this.measure()

    this.ro = new ResizeObserver(() => {
      this.measure()
      this.reflowHome()
      this.reform()
    })
    if (canvas.parentElement) this.ro.observe(canvas.parentElement)

    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(
        (entries) => {
          this.visible = entries[0]?.isIntersecting ?? true
          if (this.visible) this.start()
        },
        { rootMargin: '80px' },
      )
      this.io.observe(canvas)
    }

    this.ensurePool(this.baseCount)
    this.drift()
    this.start()
  }

  private measure() {
    const parent = this.canvas.parentElement
    const rect = parent ? parent.getBoundingClientRect() : this.canvas.getBoundingClientRect()
    const cssW = Math.max(1, Math.round(rect.width))
    const cssH = Math.max(1, Math.round(rect.height))
    this.dpr = Math.min(2, window.devicePixelRatio || 1)
    this.w = cssW
    this.h = cssH
    this.canvas.width = Math.round(cssW * this.dpr)
    this.canvas.height = Math.round(cssH * this.dpr)
    this.canvas.style.width = `${cssW}px`
    this.canvas.style.height = `${cssH}px`
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
  }

  private makeParticle(): Particle {
    const w = this.w || 300
    const h = this.h || 600
    const hx = rand(w * 0.06, w * 0.94)
    const hy = rand(h * 0.06, h * 0.94)
    return {
      x: hx + rand(-40, 40),
      y: hy + rand(-40, 40),
      vx: 0,
      vy: 0,
      tx: hx,
      ty: hy,
      hx,
      hy,
      size: rand(5, 11),
      color: Math.floor(Math.random() * this.palette.length),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.25, 0.6),
      delayUntil: 0,
      free: false,
    }
  }

  private ensurePool(n: number) {
    const target = Math.max(8, n)
    if (this.particles.length < target) {
      while (this.particles.length < target) this.particles.push(this.makeParticle())
    } else if (this.particles.length > target) {
      this.particles.length = target
    }
  }

  private reflowHome() {
    const w = this.w
    const h = this.h
    for (const p of this.particles) {
      p.hx = Math.min(w * 0.94, Math.max(w * 0.06, p.hx))
      p.hy = Math.min(h * 0.94, Math.max(h * 0.06, p.hy))
    }
  }

  /** Re-apply the current formation after a resize. */
  private reform() {
    if (this.mode === 'text' && this.lastText) this.formText(this.lastText.text, this.lastText.layout)
    else if (this.mode === 'heart' && this.heartOpts) this.formHeart(this.heartOpts)
  }

  /** Sparse ambient drifting sparks. */
  drift(count?: number) {
    this.mode = 'drift'
    this.lastText = null
    this.heartOpts = null
    this.jitter = 1
    this.ensurePool(count ?? this.baseCount)
    for (const p of this.particles) {
      p.free = false
      p.tx = p.hx
      p.ty = p.hy
    }
  }

  /** Gather particles into the shape of a piece of text. */
  formText(text: string, layout: TextLayout) {
    const clean = text.trim()
    if (!clean) return
    this.mode = 'text'
    this.lastText = { text: clean, layout }
    this.heartOpts = null
    this.jitter = 0.75

    // Wait for the display font once, then re-sample so letterforms match the page.
    if (typeof document !== 'undefined' && document.fonts) {
      const spec = `600 ${Math.round(layout.fontSize)}px "Fraunces Variable"`
      if (!document.fonts.check(spec)) {
        document.fonts
          .load(spec, clean)
          .then(() => {
            if (!this.destroyed && this.mode === 'text' && this.lastText?.text === clean) {
              this.formText(clean, layout)
            }
          })
          .catch(() => undefined)
      }
    }

    const pts = this.sampleText(clean, layout)
    if (!pts.length) return
    const target = Math.min(920, Math.max(this.baseCount, pts.length))
    this.ensurePool(target)
    const now = performance.now()
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i]
      const pt = pts[i % pts.length]
      p.tx = pt.x + rand(-0.8, 0.8)
      p.ty = pt.y + rand(-0.8, 0.8)
      p.free = false
      p.delayUntil = now + rand(0, 240)
      p.size = rand(6.5, 10.5)
    }
  }

  /** Gather particles into a heart. `half` is half the heart's width. */
  formHeart(opts: { cx: number; cy: number; half: number }) {
    this.mode = 'heart'
    this.heartOpts = opts
    this.lastText = null
    this.jitter = 0.9
    const pts = this.sampleHeart(opts.cx, opts.cy, opts.half)
    const target = Math.min(920, Math.max(this.baseCount, pts.length))
    this.ensurePool(target)
    const now = performance.now()
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i]
      const pt = pts[i % pts.length]
      p.tx = pt.x + rand(-0.8, 0.8)
      p.ty = pt.y + rand(-0.8, 0.8)
      p.free = false
      p.delayUntil = now + rand(0, 260)
      p.size = rand(6.5, 10.5)
    }
  }

  /** Explode outward from a point — used when the envelope opens. */
  burst(cx = this.w / 2, cy = this.h * 0.45, power = 1) {
    this.ensurePool(Math.max(this.particles.length, Math.round(this.baseCount * 1.8)))
    for (const p of this.particles) {
      const a = Math.atan2(p.y - cy, p.x - cx) + rand(-0.5, 0.5)
      const sp = rand(2.4, 8.5) * power
      p.vx = Math.cos(a) * sp
      p.vy = Math.sin(a) * sp
      p.free = true
    }
  }

  /** Stop the burst and let particles drift again. */
  settle(count?: number) {
    this.drift(count)
  }

  private sampleText(text: string, layout: TextLayout): { x: number; y: number }[] {
    const oc = document.createElement('canvas')
    const padX = 24
    const cw = Math.max(80, Math.round(this.w * 0.94) + padX * 2)
    const ch = Math.max(48, Math.round(layout.fontSize * 1.5))
    oc.width = cw
    oc.height = ch
    const octx = oc.getContext('2d')
    if (!octx) return []
    octx.clearRect(0, 0, cw, ch)
    octx.fillStyle = '#fff'
    octx.textAlign = 'center'
    octx.textBaseline = 'middle'
    const weight = layout.weight ?? 600
    const family = '"Fraunces Variable", "Iowan Old Style", Georgia, serif'
    let fs = layout.fontSize
    octx.font = `${weight} ${fs}px ${family}`
    const maxW = cw - padX * 2
    const measured = octx.measureText(text).width
    if (measured > maxW) {
      fs = fs * (maxW / measured)
      octx.font = `${weight} ${fs}px ${family}`
    }
    octx.fillText(text, cw / 2, ch / 2)

    const data = octx.getImageData(0, 0, cw, ch).data
    const step = 2
    const pts: { x: number; y: number }[] = []
    for (let y = 0; y < ch; y += step) {
      for (let x = 0; x < cw; x += step) {
        if (data[(y * cw + x) * 4 + 3] > 120) {
          pts.push({ x: layout.cx - cw / 2 + x, y: layout.cy - ch / 2 + y })
        }
      }
    }
    if (pts.length > 820) {
      const stride = Math.ceil(pts.length / 820)
      const thin: { x: number; y: number }[] = []
      for (let i = 0; i < pts.length; i += stride) thin.push(pts[i])
      return thin
    }
    return pts
  }

  private sampleHeart(cx: number, cy: number, half: number): { x: number; y: number }[] {
    // Fill the classic parametric heart with an even grid of points (point-in-polygon test),
    // so the sparks spread uniformly and the top cleft stays crisp.
    const poly: [number, number][] = []
    const N = 120
    for (let i = 0; i < N; i++) {
      const t = (i / N) * Math.PI * 2
      const hx = (16 * Math.pow(Math.sin(t), 3)) / 16
      const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16
      poly.push([hx, hy])
    }
    const inside = (px: number, py: number) => {
      let hit = false
      for (let i = 0, j = N - 1; i < N; j = i++) {
        const xi = poly[i][0]
        const yi = poly[i][1]
        const xj = poly[j][0]
        const yj = poly[j][1]
        if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) hit = !hit
      }
      return hit
    }

    const stepPx = Math.max(3.4, half / 24)
    const stepU = stepPx / half
    const pts: { x: number; y: number }[] = []
    for (let uy = 0.86; uy >= -1.1; uy -= stepU) {
      for (let ux = -1.02; ux <= 1.02; ux += stepU) {
        if (inside(ux, uy)) pts.push({ x: cx + ux * half, y: cy - uy * half })
      }
    }
    if (pts.length > 780) {
      const stride = Math.ceil(pts.length / 780)
      const thin: { x: number; y: number }[] = []
      for (let i = 0; i < pts.length; i += stride) thin.push(pts[i])
      return thin
    }
    return pts
  }

  private frame = (now: number) => {
    if (this.destroyed) return
    this.raf = requestAnimationFrame(this.frame)
    if (!this.visible || document.hidden) {
      this.last = now
      return
    }
    const dt = Math.min(48, now - this.last || 16)
    this.last = now
    const k = dt / 16.67
    const time = (now - this.t0) / 1000
    const ctx = this.ctx
    ctx.clearRect(0, 0, this.w, this.h)

    if (this.mode === 'heart' && this.heartOpts) {
      const { cx, cy, half } = this.heartOpts
      const pulse = 0.82 + 0.18 * Math.sin(time * 2.1)
      const rad = half * 2.1 * pulse
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad)
      g.addColorStop(0, 'rgba(255,170,120,0.20)')
      g.addColorStop(0.45, 'rgba(255,120,120,0.08)')
      g.addColorStop(1, 'rgba(255,120,120,0)')
      ctx.save()
      ctx.globalCompositeOperation = this.addBlend ? 'lighter' : 'source-over'
      ctx.fillStyle = g
      ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2)
      ctx.restore()
    }

    const forming = this.mode !== 'drift'
    ctx.save()
    ctx.globalCompositeOperation = this.addBlend ? 'lighter' : 'source-over'

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i]
      if (p.free) {
        p.x += p.vx * k
        p.y += p.vy * k
        const fr = Math.pow(0.94, k)
        p.vx *= fr
        p.vy = p.vy * fr - 0.045 * k
        if (p.x < -30) p.x = this.w + 30
        if (p.x > this.w + 30) p.x = -30
        if (p.y < -30) p.y = this.h + 30
      } else {
        const waiting = forming && now < p.delayUntil
        if (!forming || waiting) {
          const dx = p.hx + Math.sin(time * p.speed + p.phase) * 26
          const dy = p.hy + Math.cos(time * p.speed * 0.8 + p.phase * 1.9) * 20
          p.x += (dx - p.x) * 0.022 * k
          p.y += (dy - p.y) * 0.022 * k
          continue
        }
        const tx = p.tx + Math.sin(time * 1.2 + p.phase * 6.0) * this.jitter
        const ty = p.ty + Math.cos(time * 1.35 + p.phase * 7.0) * this.jitter
        p.x += (tx - p.x) * 0.085 * k
        p.y += (ty - p.y) * 0.085 * k
      }

      const twinkle = 0.72 + 0.28 * Math.sin(time * p.speed * 3.2 + p.phase * 9)
      const sprite = this.sprites[p.color]
      const size = p.size * twinkle * (this.addBlend ? 1 : 0.8)
      // soft bloom on a sparse subset keeps the formation luminous without heavy fill cost
      if (forming && (i % 5 === 0)) {
        const bs = size * 3.1
        ctx.globalAlpha = this.addBlend ? 0.16 : 0.1
        ctx.drawImage(sprite, p.x - bs / 2, p.y - bs / 2, bs, bs)
      }
      ctx.globalAlpha = this.addBlend ? 0.92 : 0.55
      ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size)
    }
    ctx.restore()
    ctx.globalAlpha = 1
  }

  /** Draw one static frame (for reduced-motion contexts). */
  renderOnce() {
    const wasVisible = this.visible
    this.visible = true
    this.last = performance.now()
    this.frame(this.last)
    cancelAnimationFrame(this.raf)
    this.visible = wasVisible
  }

  private start() {
    if (this.raf || this.destroyed) return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.frame)
  }

  destroy() {
    this.destroyed = true
    cancelAnimationFrame(this.raf)
    this.raf = 0
    this.ro?.disconnect()
    this.io?.disconnect()
  }
}
