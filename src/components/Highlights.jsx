import { useEffect, useRef, useState } from 'react'

// Stats cards (after 21st.dev "stats-bold") and a tilted platform marquee (after "marquee-01").
const stats = [
  { value: 8, label: 'TikTok effects', detail: 'Games, quizzes & generators', tone: 'var(--yellow)' },
  { value: 2, label: 'Challenge wins', detail: 'Genshin Impact · Honkai: Star Rail', tone: 'var(--sky)' },
  { value: 2, label: 'Brand commissions', detail: 'Tokopedia · TikTok Shop Indonesia', tone: 'var(--lime)' },
  { value: 100, suffix: '+', label: 'CapCut VFX made', detail: 'CapCut VFX Creator Program', tone: 'var(--violet)' },
]

const platforms = [
  'TikTok Effect House',
  'CapCut',
  'YouTube Effect Maker',
  'Genshin Impact',
  'Honkai: Star Rail',
  'Tokopedia',
  'TikTok Shop Indonesia',
]

function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let frame
    setShown(0)

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / 1100)
        setShown(Math.round(value * (1 - (1 - progress) ** 3)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.6 })

    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return <span ref={ref} aria-label={`${value}${suffix}`}>{shown}{suffix}</span>
}

function Highlights() {
  return (
    <>
      <dl className="p-stats" aria-label="Highlights">
        {stats.map((stat) => (
          <div className="p-stat" style={{ '--tone': stat.tone }} key={stat.label}>
            <dt>{stat.label}</dt>
            <dd className="p-stat-number"><CountUp value={stat.value} suffix={stat.suffix} /></dd>
            <dd className="p-stat-detail">{stat.detail}</dd>
          </div>
        ))}
      </dl>
      <div className="p-marquee" aria-label="Platforms and campaigns">
        <ul>
          {[...platforms, ...platforms].map((name, index) => (
            <li key={`${name}-${index}`} aria-hidden={index >= platforms.length}>{name}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Highlights
