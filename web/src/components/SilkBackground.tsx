import { useEffect, useRef } from 'react'

/**
 * SilkBackground — a single lightweight WebGL layer: warm cream silk light
 * that drifts slowly and leans gently toward the pointer.
 * Falls back to a CSS gradient if WebGL is unavailable, and renders a single
 * static frame when the visitor prefers reduced motion.
 */

const VERT = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 res = uRes;
  vec2 uv = gl_FragCoord.xy / res;
  float aspect = res.x / res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  float t = uTime * 0.032;
  vec2 q = vec2(
    fbm(p * 1.35 + vec2(0.0, t)),
    fbm(p * 1.35 + vec2(4.7, 1.3) - vec2(t * 0.8, 0.0))
  );
  float f = fbm(p * 1.15 + q * 2.1 + vec2(t * 0.45, t * 0.2));

  vec3 cream = vec3(0.984, 0.957, 0.918);
  vec3 blush = vec3(0.965, 0.845, 0.805);
  vec3 terra = vec3(0.800, 0.430, 0.270);
  vec3 rose  = vec3(0.760, 0.270, 0.400);

  vec3 col = mix(cream, blush, smoothstep(0.22, 0.82, f));
  col = mix(col, terra, smoothstep(0.50, 0.96, q.x) * 0.40);
  col = mix(col, rose, smoothstep(0.56, 0.98, q.y) * 0.30);

  // silk folds: soft highlight streaks running across the weave
  float folds = 0.5 + 0.5 * sin((p.y * 2.4 + f * 2.6 + t * 1.8) * 3.14159);
  col = mix(col, vec3(1.0, 0.985, 0.965), smoothstep(0.56, 0.98, folds) * 0.42);
  col *= 0.93 + 0.07 * folds;

  // warm light from the upper left
  vec2 lp = vec2(uv.x * aspect, uv.y);
  float l = smoothstep(1.15, 0.0, distance(lp, vec2(0.22 * aspect, 1.0)));
  col += vec3(1.0, 0.88, 0.68) * l * 0.10;

  // pointer warmth (subtle)
  float d = smoothstep(0.62, 0.0, distance(lp, vec2(uPointer.x * aspect, uPointer.y)));
  col += vec3(1.0, 0.80, 0.60) * d * 0.05;

  // melt gently into the page cream at the bottom edge
  float bottom = smoothstep(0.0, 0.30, uv.y);
  col = mix(cream, col, 0.25 + 0.75 * bottom);

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh)
    return null
  }
  return sh
}

export default function SilkBackground({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    })
    if (!gl) {
      canvas.style.display = 'none'
      return
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) {
      canvas.style.display = 'none'
      return
    }
    const prog = gl.createProgram()
    if (!prog) {
      canvas.style.display = 'none'
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.style.display = 'none'
      return
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uPointer = gl.getUniformLocation(prog, 'uPointer')

    let raf = 0
    let visible = true
    let lost = false
    const pointer = { x: 0.5, y: 0.6, tx: 0.5, ty: 0.6 }
    const t0 = performance.now()

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const scale = Math.min(1.0, 0.62 * Math.min(1.5, window.devicePixelRatio || 1) + 0.25)
      const w = Math.max(2, Math.round(rect.width * scale))
      const h = Math.max(2, Math.round(rect.height * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
    }

    const draw = (now: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, (now - t0) / 1000)
      gl.uniform2f(uPointer, pointer.x, pointer.y)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const loop = (now: number) => {
      if (lost) return
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      draw(now)
    }

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = (e.clientX - rect.left) / rect.width
      pointer.ty = 1 - (e.clientY - rect.top) / rect.height
    }

    const onLost = (e: Event) => {
      e.preventDefault()
      lost = true
      cancelAnimationFrame(raf)
      canvas.style.display = 'none'
    }
    canvas.addEventListener('webglcontextlost', onLost)

    const ro = new ResizeObserver(() => {
      resize()
      if (reduce || !visible) draw(performance.now())
    })
    ro.observe(canvas)
    resize()

    let io: IntersectionObserver | undefined
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true
      })
      io.observe(canvas)
    }

    if (reduce) {
      draw(performance.now())
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true })
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io?.disconnect()
      window.removeEventListener('pointermove', onPointer)
      canvas.removeEventListener('webglcontextlost', onLost)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buf)
    }
  }, [])

  return (
    <div className={`silk ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
