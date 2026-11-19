import { useEffect, useRef, useState } from 'react'

// Stats row (after 21st.dev "stats-bold") and platform marquee (after "marquee-01").
const stats = [
  { value: 8, label: 'Featured TikTok effects', detail: 'Games, quizzes & generators' },
  { value: 2, label: 'Effect challenge wins', detail: 'Genshin Impact · Honkai: Star Rail' },
  { value: 2, label: 'Brand commissions', detail: 'Tokopedia · TikTok Shop Indonesia' },
  { value: 100, suffix: '+', label: 'CapCut VFX produced', detail: 'CapCut VFX Creator Program' },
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
    <section className="highlights" aria-label="Highlights">
      <dl className="stats-row">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>
              <strong><CountUp value={stat.value} suffix={stat.suffix} /></strong>
              <span>{stat.detail}</span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="platform-marquee">
        <p className="eyebrow">Platforms & campaigns</p>
        <div className="marquee-window">
          <ul className="marquee-track">
            {[...platforms, ...platforms].map((name, index) => (
              <li key={`${name}-${index}`} aria-hidden={index >= platforms.length}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Highlights
