import { useEffect, useRef } from 'react'

// The tools behind the work as a glowing 3D graph: skill nodes sit on a sphere that turns slowly and seamlessly,
// drawn in perspective (near nodes bigger and brighter), back to front. The pointer tilts the sphere; hovering a
// skill lights it and its links. Pulses travel along the links. A shell of faint particles turns with it for depth.
// Desktop: the right side of the hero. Phone: the space above the words. Reduced motion: a still sphere.
const TAU = Math.PI * 2

const colors = {
  ar: [104, 214, 236],
  web: [172, 150, 255],
  ios: [244, 242, 238],
  craft: [255, 120, 92],
}

const skills = [
  { id: 'effecthouse', label: 'Effect House', group: 'ar' },
  { id: 'glsl', label: 'GLSL shaders', group: 'web' },
  { id: 'instagram', label: 'Instagram AR', group: 'ar' },
  { id: 'three', label: 'Three.js', group: 'web' },
  { id: 'capcut', label: 'CapCut VFX', group: 'ar' },
  { id: 'game', label: 'Game design', group: 'craft' },
  { id: 'youtube', label: 'YouTube Effect Maker', group: 'ar' },
  { id: 'swiftui', label: 'SwiftUI', group: 'ios' },
  { id: 'motion', label: 'Motion', group: 'craft' },
]

const links = [
  ['effecthouse', 'glsl'], ['effecthouse', 'game'], ['effecthouse', 'youtube'], ['instagram', 'game'],
  ['instagram', 'effecthouse'], ['capcut', 'motion'], ['motion', 'glsl'], ['glsl', 'three'],
  ['three', 'swiftui'], ['capcut', 'glsl'], ['youtube', 'three'], ['swiftui', 'game'],
]

// evenly spread points on a unit sphere
const fibonacci = (count, index) => {
  const y = 1 - ((index + 0.5) / count) * 2
  const r = Math.sqrt(1 - y * y)
  const a = index * Math.PI * (3 - Math.sqrt(5))
  return [Math.cos(a) * r, y, Math.sin(a) * r]
}

function SkillGraph({ pointer }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let phone = false
    let frame = 0
    let visible = true
    let pulses = []
    let lastPulse = 0
    const tilt = { x: 0, y: 0 }
    const nodes = skills.map((skill, index) => ({ ...skill, base: fibonacci(skills.length, index), phase: index * 1.9 }))
    const byId = Object.fromEntries(nodes.map((node) => [node.id, node]))
    const edges = links.map(([a, b]) => ({ a: byId[a], b: byId[b] }))
    const shell = Array.from({ length: 90 }, (_, index) => fibonacci(90, index).map((v) => v * (1.32 + ((index * 37) % 11) / 40)))

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      phone = width < 760
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const frameOf = () => (phone
      ? { cx: width * 0.5, cy: height * 0.25, r: Math.min(width * 0.3, height * 0.14) }
      : { cx: width * 0.73, cy: height * 0.5, r: Math.min(width * 0.17, height * 0.3) })

    // rotate a unit point by the sphere's turn and tilt, then project it with perspective
    const project = (point, angle, view) => {
      const [x0, y0, z0] = point
      const ay = angle + tilt.y
      const x1 = x0 * Math.cos(ay) + z0 * Math.sin(ay)
      const z1 = -x0 * Math.sin(ay) + z0 * Math.cos(ay)
      const ax = 0.32 + tilt.x
      const y2 = y0 * Math.cos(ax) - z1 * Math.sin(ax)
      const z2 = y0 * Math.sin(ax) + z1 * Math.cos(ax)
      const distance = 3.2
      const scale = distance / (distance - z2)
      return { x: view.cx + x1 * view.r * scale, y: view.cy + y2 * view.r * scale, z: z2, scale, depth: (z2 + 1.4) / 2.8 }
    }

    const rgba = (c, a) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${Math.max(0, Math.min(1, a))})`

    const glow = (x, y, radius, color, alpha) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, radius)
      g.addColorStop(0, rgba(color, alpha))
      g.addColorStop(0.35, rgba(color, alpha * 0.35))
      g.addColorStop(1, rgba(color, 0))
      ctx.fillStyle = g
      ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU); ctx.fill()
    }

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height)
      const still = motion.matches
      const view = frameOf()
      const angle = still ? 0.6 : time * 0.00011
      const p = pointer.current
      const targetY = p.active ? (p.x - 0.5) * 0.9 : 0
      const targetX = p.active ? (p.y - 0.5) * 0.6 : 0
      tilt.y += (targetY - tilt.y) * 0.04
      tilt.x += (targetX - tilt.x) * 0.04

      nodes.forEach((node) => { node.s = project(node.base, angle, view) })

      // hovered skill: the nearest projected node under the pointer
      let focus = null
      if (p.active) {
        let best = phone ? 30 : 42
        nodes.forEach((node) => {
          const d = Math.hypot(node.s.x - p.x * width, node.s.y - p.y * height)
          if (d < best) { best = d; focus = node }
        })
      }
      canvas.style.cursor = focus ? 'pointer' : ''
      const isLinked = (node) => focus && edges.some((e) => (e.a === focus && e.b === node) || (e.b === focus && e.a === node))

      ctx.globalCompositeOperation = 'lighter'

      // particle shell
      shell.forEach((point) => {
        const s = project(point, angle * 0.8, view)
        ctx.fillStyle = `rgba(170, 210, 230, ${0.08 + s.depth * 0.32})`
        ctx.beginPath(); ctx.arc(s.x, s.y, 0.5 + s.depth * 1.1, 0, TAU); ctx.fill()
      })

      // links, glowing, dimmer at the back
      edges.forEach((edge) => {
        const lit = focus && (edge.a === focus || edge.b === focus)
        const depth = (edge.a.s.depth + edge.b.s.depth) / 2
        const alpha = (lit ? 1 : focus ? 0.1 : 0.3 + depth * 0.4)
        const grad = ctx.createLinearGradient(edge.a.s.x, edge.a.s.y, edge.b.s.x, edge.b.s.y)
        grad.addColorStop(0, rgba(colors[edge.a.group], alpha))
        grad.addColorStop(1, rgba(colors[edge.b.group], alpha))
        ctx.save()
        ctx.shadowColor = rgba(colors[edge.a.group], lit ? 0.9 : 0.5 * depth)
        ctx.shadowBlur = lit ? 20 : 12
        ctx.strokeStyle = grad
        ctx.lineWidth = (lit ? 1.8 : 0.7 + depth * 0.8)
        ctx.beginPath(); ctx.moveTo(edge.a.s.x, edge.a.s.y); ctx.lineTo(edge.b.s.x, edge.b.s.y); ctx.stroke()
        ctx.restore()
      })

      // pulses travelling along the links in 3D
      if (!still) {
        if (time - lastPulse > 520) {
          pulses.push({ edge: edges[Math.floor(Math.random() * edges.length)], start: time, dur: 1300 + Math.random() * 900, reverse: Math.random() < 0.5 })
          pulses = pulses.slice(-8)
          lastPulse = time
        }
        pulses = pulses.filter((pulse) => {
          const t = (time - pulse.start) / pulse.dur
          if (t > 1) return false
          const from = pulse.reverse ? pulse.edge.b : pulse.edge.a
          const to = pulse.reverse ? pulse.edge.a : pulse.edge.b
          const e = t * t * (3 - 2 * t)
          const point = from.base.map((v, i) => v + (to.base[i] - v) * e)
          const s = project(point, angle, view)
          const fade = Math.sin(t * Math.PI)
          glow(s.x, s.y, 22 * s.scale, colors[to.group], 1 * fade)
          ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * fade})`
          ctx.beginPath(); ctx.arc(s.x, s.y, 1.6 * s.scale, 0, TAU); ctx.fill()
          return true
        })
      }

      // nodes, back to front, with layered glow
      const ordered = [...nodes].sort((a, b) => a.s.z - b.s.z)
      ordered.forEach((node) => {
        const s = node.s
        const c = colors[node.group]
        const isFocus = node === focus
        const dim = focus && !isFocus && !isLinked(node)
        const breathe = still ? 1 : 0.85 + Math.sin(time * 0.0022 + node.phase) * 0.15
        const core = (phone ? 3.6 : 5) * s.scale * (isFocus ? 1.5 : 1) * breathe
        const strength = dim ? 0.25 : (0.45 + s.depth * 0.55) * (isFocus ? 1.4 : 1)
        glow(s.x, s.y, core * 16, c, 0.32 * strength)
        glow(s.x, s.y, core * 6, c, 0.85 * strength)
        ctx.save()
        ctx.shadowColor = rgba(c, 1)
        ctx.shadowBlur = 28 * strength
        ctx.fillStyle = rgba(c, Math.min(1, 0.6 + strength * 0.5))
        ctx.beginPath(); ctx.arc(s.x, s.y, core, 0, TAU); ctx.fill()
        ctx.fillStyle = `rgba(255, 255, 255, ${0.85 * strength})`
        ctx.beginPath(); ctx.arc(s.x, s.y, core * 0.45, 0, TAU); ctx.fill()
        ctx.restore()
      })

      // labels on top, normal blending
      ctx.globalCompositeOperation = 'source-over'
      ctx.textBaseline = 'middle'
      ordered.forEach((node) => {
        const s = node.s
        const isFocus = node === focus
        const dim = focus && !isFocus && !isLinked(node)
        const alpha = dim ? 0.22 : isFocus || isLinked(node) ? 1 : 0.35 + s.depth * 0.6
        const size = (phone ? 8.5 : 10) * (0.85 + s.scale * 0.2) * (isFocus ? 1.15 : 1)
        ctx.font = `500 ${size.toFixed(1)}px "DM Mono", ui-monospace, monospace`
        if ('letterSpacing' in ctx) ctx.letterSpacing = '0.08em'
        const text = node.label.toUpperCase()
        const offset = 10 + 4 * s.scale
        const right = s.x + offset + ctx.measureText(text).width < width - 8
        ctx.textAlign = right ? 'left' : 'right'
        ctx.fillStyle = `rgba(242, 240, 236, ${alpha})`
        ctx.fillText(text, s.x + (right ? offset : -offset), s.y)
      })

      if (!still && visible && !document.hidden) frame = requestAnimationFrame(draw)
    }

    const restart = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const onPointer = () => { if (motion.matches) restart() }

    const sizeObserver = new ResizeObserver(() => { resize(); restart() })
    const viewObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) restart() })
    sizeObserver.observe(canvas)
    viewObserver.observe(canvas)
    document.addEventListener('visibilitychange', restart)
    motion.addEventListener('change', restart)
    window.addEventListener('pointermove', onPointer, { passive: true })
    resize()
    restart()

    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      viewObserver.disconnect()
      document.removeEventListener('visibilitychange', restart)
      motion.removeEventListener('change', restart)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [pointer])

  return <canvas ref={canvasRef} className="hero-graph" aria-hidden="true" />
}

export default SkillGraph
