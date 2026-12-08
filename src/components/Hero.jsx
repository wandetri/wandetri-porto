import AbstractVfxBackground from './AbstractVfxBackground'

function Hero() {
  return (
    <section className="hero" id="top">
      <AbstractVfxBackground />
      <div className="hero-shade" />
      <div className="hero-copy">
        <p className="eyebrow">Developer · AR creator · Indonesia</p>
        <h1>Wande<br />Tricada</h1>
        <div className="hero-lower">
          <h2>I build playful, interactive experiences.</h2>
          <p>AR games for TikTok and Instagram, interactive websites and iOS apps, made for the places people already are. 1st place worldwide in the Effect House × Genshin Impact challenge.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">See selected work</a>
            <a className="button button-secondary" href="#works">Watch the effects</a>
          </div>
        </div>
      </div>
      <div className="hero-index"><span>AR · Web · iOS</span><span>Interactive</span></div>
      <span className="scroll-mark">Scroll to explore ↓</span>
    </section>
  )
}

export default Hero
