// The dealt film hero (assets/layout/hero-film.html): the showreel's poster in one cinema frame, the words in
// a solid box on its calm left side, the play control running the film in the frame (layout.js, data-film).
// CLIENT FILE showreel: videos/showreel.mp4 (1920x1080, H.264, 12 s, cut from the eight effect captures)
// and posters/showreel.jpg (its first frame).
function Hero() {
  return (
    <section className="hero hero--film" data-enter aria-labelledby="hero-h">
      <div className="wrap"><div className="hero-text hero__in">
        <div className="hero__media hero__fill">
          <picture>
            <source media="(max-width: 639px)" srcSet="posters/frames/cake-language.jpg" />
            <img src="posters/showreel.jpg" width="1920" height="1080" alt="The showreel's first frame: the Cake Language and Genshin Reaction Quiz effects running in the TikTok camera" style={{ '--ly-pos': '78% 50%', '--ly-pos-phone': '50% 40%' }} fetchPriority="high" />
          </picture>
          <div className="hero__over">
            <div>
              <h1 id="hero-h">Wande Tricada, AR effects for TikTok</h1>
              <p className="hero__lead">Quiz games, name generators and character filters made in TikTok Effect House, plus VFX for CapCut. First place in the Effect House × Genshin Impact Challenge.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="mailto:hi@wandetri.com?subject=Effect%20request">Request an effect</a>
                <a className="btn btn--secondary" href="#effects">See the effects</a>
              </div>
            </div>
            <button className="ly-play" type="button" data-film="videos/showreel.mp4">
              <span className="ly-play__disc"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4.5 2.6v12.8c0 .8.9 1.3 1.6.9l10.3-6.4c.6-.4.6-1.3 0-1.7L6.1 1.7c-.7-.4-1.6.1-1.6.9Z" fill="currentColor" /></svg></span>
              <span className="ly-play__label">Play the showreel<small>Eight effects, 0:12</small></span>
            </button>
          </div>
        </div>
      </div></div>
    </section>
  )
}

export default Hero
