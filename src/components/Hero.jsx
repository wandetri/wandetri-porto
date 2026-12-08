import { useRef } from 'react'
import ShaderField from './ShaderField'
import SkillGraph from './SkillGraph'

function Hero() {
  // The pointer, as a share of the hero's size, shared by the shader and the skill graph.
  const pointer = useRef({ x: 0.7, y: 0.5, active: false })

  const track = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointer.current = {
      x: (event.clientX - bounds.left) / bounds.width,
      y: (event.clientY - bounds.top) / bounds.height,
      active: event.pointerType === 'mouse' || event.pointerType === 'pen' || event.type === 'pointerdown',
    }
  }
  const leave = () => { pointer.current = { ...pointer.current, active: false } }

  return (
    <section className="hero" id="top" onPointerMove={track} onPointerDown={track} onPointerLeave={leave}>
      <ShaderField pointer={pointer} />
      <div className="hero-shade" />
      <SkillGraph pointer={pointer} />
      <div className="hero-copy">
        <p className="eyebrow">Developer · AR creator · Indonesia</p>
        <h1>Wande Tricada</h1>
        <div className="hero-lower">
          <h2>I build playful, interactive experiences.</h2>
          <p>AR effects and games for TikTok and YouTube, interactive websites and iOS apps, made for the places people already are. Multiple-time effect challenge winner.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">See selected work</a>
            <a className="button button-secondary" href="#works">Watch the effects</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
