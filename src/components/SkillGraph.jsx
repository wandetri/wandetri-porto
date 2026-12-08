import { useEffect, useRef } from 'react'

// An interactive graph of the tools behind the work. Skill nodes drift around fixed anchors, step aside from the
// pointer, light up with their links on hover, and pulses travel along the links. Small ambient nodes fill in
// the network. Desktop: the right side of the hero. Phone: the space above the words.
const TAU = Math.PI * 2

const colors = {
  ar: [104, 210, 230],
  web: [158, 143, 231],
  ios: [242, 240, 236],
  craft: [229, 112, 88],
}

// x, y: anchor on desktop (share of the hero); mx, my: anchor on a phone
const skills = [
  { id: 'effecthouse', label: 'Effect House', group: 'ar', x: 0.66, y: 0.3, mx: 0.2, my: 0.16 },
  { id: 'instagram', label: 'Instagram AR', group: 'ar', x: 0.86, y: 0.22, mx: 0.72, my: 0.12 },
  { id: 'youtube', label: 'YouTube Effect Maker', group: 'ar', x: 0.58, y: 0.5, mx: 0.12, my: 0.33 },
  { id: 'capcut', label: 'CapCut VFX', group: 'ar', x: 0.9, y: 0.48, mx: 0.8, my: 0.3 },
  { id: 'glsl', label: 'GLSL shaders', group: 'web', x: 0.76, y: 0.4, mx: 0.46, my: 0.24 },
  { id: 'three', label: 'Three.js', group: 'web', x: 0.7, y: 0.64, mx: 0.38, my: 0.41 },
  { id: 'js', label: 'JavaScript', group: 'web', x: 0.86, y: 0.7, mx: 0.68, my: 0.46 },
  { id: 'supabase', label: 'Supabase', group: 'web', x: 0.94, y: 0.86, mx: 0.88, my: 0.4 },
  { id: 'swiftui', label: 'SwiftUI', group: 'ios', x: 0.6, y: 0.82, mx: 0.16, my: 0.48 },
  { id: 'sqlite', label: 'SQLite', group: 'ios', x: 0.74, y: 0.88, mx: 0.3, my: 0.56 },
  { id: 'game', label: 'Game design', group: 'craft', x: 0.78, y: 0.14, mx: 0.52, my: 0.07 },
  { id: 'motion', label: 'Motion', group: 'craft', x: 0.95, y: 0.34, mx: 0.9, my: 0.2 },
]

const links = [
  ['effecthouse', 'glsl'], ['effecthouse', 'game'], ['effecthouse', 'youtube'], ['instagram', 'game'],
  ['instagram', 'effecthouse'], ['capcut', 'motion'], ['motion', 'glsl'], ['glsl', 'three'], ['three', 'js'],
  ['js', 'supabase'], ['three', 'swiftui'], ['swiftui', 'sqlite'], ['capcut', 'glsl'], ['youtube', 'three'],
]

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
    let ambient = []
    let pulses = []
    let lastPulse = 0
    const nodes = skills.map((skill, index) => ({ ...skill, ox: 0, oy: 0, phase: index * 1.7, px: 0, py: 0 }))
    const byId = Object.fromEntries(nodes.map((node) => [node.id, node]))
    const edges = links.map(([a, b]) => ({ a: byId[a], b: byId[b] }))

    const seedAmbient = () => {
      const count = phone ? 16 : 34
      ambient = Array.from({ length: count }, () => ({
        x: phone ? Math.random() : 0.48 + Math.random() * 0.52,
        y: phone ? 0.06 + Math.random() * 0.38 : Math.random(),
        vx: (Math.random() - 0.5) * 0.00012,
        vy: (Math.random() - 0.5) * 0.0001,
        r: 0.6 + Math.random() * 1.1,
      }))
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      phone = width < 760
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      seedAmbient()
    }

    const place = (time) => {
      const still = motion.matches
      const p = pointer.current
      const pxPointer = p.x * width
      const pyPointer = p.y * height
      nodes.forEach((node) => {
        const ax = (phone ? node.mx : node.x) * width
        const ay = (phone ? 0.1 + node.my * 0.52 : node.y) * height
        const drift = still ? 0 : 1
        const dx = Math.sin(time * 0.00035 + node.phase) * 10 * drift
        const dy = Math.cos(time * 0.0003 + node.phase * 1.3) * 8 * drift
        let tx = 0
        let ty = 0
        if (p.active) {
          const vx = ax - pxPointer
          const vy = ay - pyPointer
          const d = Math.hypot(vx, vy)
          const reach = phone ? 90 : 150
          const hold = phone ? 30 : 52
          // nodes in a ring around the pointer step aside; the one under it stays, so it can be hovered
          if (d < reach && d > hold) {
            const push = (reach - d) * 0.32
            tx = (vx / d) * push
            ty = (vy / d) * push
          }
        }
        node.ox += (tx - node.ox) * 0.08
        node.oy += (ty - node.oy) * 0.08
        node.px = ax + dx + node.ox
        node.py = ay + dy + node.oy
      })
    }

    const hovered = () => {
      const p = pointer.current
      if (!p.active) return null
      let best = null
      let bestD = phone ? 34 : 48
      nodes.forEach((node) => {
        const d = Math.hypot(node.px - p.x * width, node.py - p.y * height)
        if (d < bestD) { best = node; bestD = d }
      })
      return best
    }

    const rgba = (c, a) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height)
      place(time)
      const focus = hovered()
      canvas.style.cursor = focus ? 'pointer' : ''

      // ambient network
      if (!motion.matches) ambient.forEach((a) => {
        a.x += a.vx; a.y += a.vy
        if (a.x < (phone ? 0 : 0.46) || a.x > 1) a.vx *= -1
        if (a.y < (phone ? 0.06 : 0) || a.y > (phone ? 0.44 : 1)) a.vy *= -1
      })
      const points = ambient.map((a) => ({ x: a.x * width, y: a.y * height, r: a.r }))
      const reach = phone ? 90 : 130
      ctx.lineWidth = 0.6
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const d = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y)
          if (d < reach) {
            ctx.strokeStyle = `rgba(150, 190, 210, ${(1 - d / reach) * 0.12})`
            ctx.beginPath(); ctx.moveTo(points[i].x, points[i].y); ctx.lineTo(points[j].x, points[j].y); ctx.stroke()
          }
        }
        ctx.fillStyle = 'rgba(190, 215, 225, 0.45)'
        ctx.beginPath(); ctx.arc(points[i].x, points[i].y, points[i].r, 0, TAU); ctx.fill()
      }

      // skill links
      edges.forEach((edge) => {
        const lit = focus && (edge.a === focus || edge.b === focus)
        const grad = ctx.createLinearGradient(edge.a.px, edge.a.py, edge.b.px, edge.b.py)
        grad.addColorStop(0, rgba(colors[edge.a.group], lit ? 0.85 : focus ? 0.12 : 0.28))
        grad.addColorStop(1, rgba(colors[edge.b.group], lit ? 0.85 : focus ? 0.12 : 0.28))
        ctx.strokeStyle = grad
        ctx.lineWidth = lit ? 1.6 : 0.9
        ctx.beginPath(); ctx.moveTo(edge.a.px, edge.a.py); ctx.lineTo(edge.b.px, edge.b.py); ctx.stroke()
      })

      // pulses along the links
      if (!motion.matches) {
        if (time - lastPulse > 700) {
          const edge = edges[Math.floor(Math.random() * edges.length)]
          pulses.push({ edge, start: time, dur: 1400 + Math.random() * 800, reverse: Math.random() < 0.5 })
          pulses = pulses.slice(-6)
          lastPulse = time
        }
        pulses = pulses.filter((pulse) => {
          const t = (time - pulse.start) / pulse.dur
          if (t > 1) return false
          const from = pulse.reverse ? pulse.edge.b : pulse.edge.a
          const to = pulse.reverse ? pulse.edge.a : pulse.edge.b
          const e = t * t * (3 - 2 * t)
          const x = from.px + (to.px - from.px) * e
          const y = from.py + (to.py - from.py) * e
          const fade = Math.sin(t * Math.PI)
          ctx.save()
          ctx.shadowColor = rgba(colors[to.group], 0.8 * fade)
          ctx.shadowBlur = 12
          ctx.fillStyle = rgba(colors[to.group], 0.95 * fade)
          ctx.beginPath(); ctx.arc(x, y, 2.2, 0, TAU); ctx.fill()
          ctx.restore()
          return true
        })
      }

      // skill nodes and labels
      ctx.textBaseline = 'middle'
      nodes.forEach((node) => {
        const c = colors[node.group]
        const isFocus = node === focus
        const linked = focus && edges.some((edge) => (edge.a === focus && edge.b === node) || (edge.b === focus && edge.a === node))
        const dim = focus && !isFocus && !linked
        const breathe = motion.matches ? 1 : 0.85 + Math.sin(time * 0.002 + node.phase) * 0.15
        const radius = (isFocus ? 7 : phone ? 3.6 : 4.4) * breathe

        ctx.fillStyle = rgba(c, dim ? 0.05 : isFocus ? 0.22 : 0.1)
        ctx.beginPath(); ctx.arc(node.px, node.py, radius * 3.2, 0, TAU); ctx.fill()
        ctx.fillStyle = rgba(c, dim ? 0.35 : 1)
        ctx.beginPath(); ctx.arc(node.px, node.py, radius, 0, TAU); ctx.fill()

        ctx.font = `500 ${phone ? 9 : isFocus ? 12 : 10.5}px "DM Mono", ui-monospace, monospace`
        if ('letterSpacing' in ctx) ctx.letterSpacing = phone ? '0.06em' : '0.08em'
        ctx.fillStyle = dim ? 'rgba(242, 240, 236, 0.28)' : isFocus || linked ? 'rgba(242, 240, 236, 1)' : 'rgba(242, 240, 236, 0.72)'
        const text = node.label.toUpperCase()
        const labelWidth = ctx.measureText(text).width
        const right = node.px + 12 + labelWidth < width - 8
        ctx.textAlign = right ? 'left' : 'right'
        ctx.fillText(text, node.px + (right ? 12 : -12), node.py)
      })

      if (!motion.matches && visible && !document.hidden) frame = requestAnimationFrame(draw)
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
