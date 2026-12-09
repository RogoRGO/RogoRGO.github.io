import { useEffect, useRef } from 'react'

type Props = { moving: boolean; mode: 'peaks' | 'waves' }
const divisions = 42
const side = divisions + 1
const hill = (x: number, y: number, spread: number) => Math.exp(-(x * x + y * y) / spread)
const points = Array.from({ length: side * side }, (_, index) => {
  const x = (index % side) * 2 / divisions - 1
  const y = Math.floor(index / side) * 2 / divisions - 1
  const peak = 1.24 * hill(x - .18, y + .21, .17) + .67 * hill(x + .46, y - .06, .12) + .52 * hill(x - .48, y - .33, .10)
  return { x, y, peak, envelope: hill(x, y, .94), phase: x * 5 + y * 3 }
})

/** Draw the field back-to-front so each cell hides the lines behind it. */
export function Terrain({ moving, mode }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const px = new Float32Array(points.length)
    const py = new Float32Array(points.length)
    const levels = new Float32Array(points.length)
    const fills: string[] = [], strokes: string[] = []
    for (let level = 0; level <= 40; level++) {
      const t = level / 40
      fills.push(`rgb(${11+Math.round(28*t)},${24+Math.round(55*t)},${30+Math.round(53*t)})`)
      strokes.push(`rgba(${80+Math.round(105*t)},${153+Math.round(98*t)},${146+Math.round(61*t)},${.42 + .56*t})`)
    }
    let width = 0, height = 0, frame = 0, previous = 0
    function paint() {
      if (!ctx || !width || !height) return
      ctx.clearRect(0, 0, width, height)
      const scale = Math.min(width * .221, height * .305)
      const time = elapsed.current
      const angle = Math.sin(time * .27) * .075
      const ca = Math.cos(angle), sa = Math.sin(angle)
      for (let i = 0; i < points.length; i++) {
        const { x, y, peak, envelope, phase } = points[i]
        const wave = Math.sin(phase - time * .85)
        const z = mode === 'peaks' ? peak * (1 + .072 * wave) : (.56 + .5 * wave) * envelope
        const u = x * ca - y * sa, v = x * sa + y * ca
        px[i] = width * .5 + (u - v) * scale
        py[i] = height * .62 + (u + v) * scale * .49 - z * scale * 1.45
        levels[i] = Math.min(1, z * .86 + .15 * Math.max(0, Math.cos(phase - time)) ** 14)
      }
      ctx.lineWidth = .75
      for (let row = 0; row < divisions; row++) {
        for (let col = 0; col < divisions; col++) {
          const a = row * side + col, b = a + 1, d = a + side, c = d + 1
          const tone = Math.round(levels[a] * 40)
          ctx.beginPath()
          ctx.moveTo(px[a], py[a]); ctx.lineTo(px[b], py[b]); ctx.lineTo(px[c], py[c]); ctx.lineTo(px[d], py[d]); ctx.closePath()
          ctx.fillStyle = fills[tone]; ctx.fill()
          ctx.strokeStyle = strokes[tone]; ctx.stroke()
        }
      }
    }
    function resize() {
      if (!canvas || !ctx) return
      width = canvas.clientWidth
      height = canvas.clientHeight
      const density = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * density)
      canvas.height = Math.round(height * density)
      ctx.setTransform(density, 0, 0, density, 0, 0)
      paint()
    }
    function tick(now: number) {
      if (!previous) previous = now
      if (now - previous >= 1000 / 24) {
        elapsed.current += Math.min(now - previous, 100) / 1000
        previous = now
        paint()
      }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      previous = 0
      if (moving && !document.hidden) frame = requestAnimationFrame(tick)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    resize(); sync()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [moving, mode])
  return <canvas ref={ref} aria-hidden="true"/>
}
