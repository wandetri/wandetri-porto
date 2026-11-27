// The dealt product hero (assets/layout/hero-product.html), re-dealt from film: one head row (the name left,
// the lead and the buttons right), then the key art edge to edge down to the fold, nothing on it.
// CLIENT FILE key art: posters/key-art.jpg (2880x1180) composed from five effect captures, centred on the
// first-place Genshin Reaction Quiz; posters/key-art-phone.jpg (1156x1024) for phones.
function Hero() {
  return (
    <section className="hero hero--product" data-enter aria-labelledby="hero-h">
      <div className="wrap"><div className="hero-text hero__in">
        <div className="hero__head">
          <div>
            <h1 id="hero-h">Wande Tricada, AR effects for TikTok</h1>
            <p className="hero__lead">Quiz games, name generators and character filters for TikTok, plus VFX for CapCut. First place in the Effect House × Genshin Impact Challenge.</p>
          </div>
          <div className="btn-row">
            <a className="btn btn--primary" href="mailto:hi@wandetri.com?subject=Effect%20request">Request an effect</a>
            <a className="btn btn--secondary" href="#effects">See the effects</a>
          </div>
        </div>
        <div className="hero__stage">
          <picture>
            <source media="(max-width: 639px)" srcSet="posters/key-art-phone.jpg" />
            <img
              src="posters/key-art.jpg"
              srcSet="posters/key-art-1440.jpg 1440w, posters/key-art.jpg 2880w"
              sizes="100vw"
              width="2880"
              height="1180"
              alt="Five TikTok effects running in the camera: Cake Language, My HSR Valentine, the Genshin Reaction Quiz, Hidden Maze and Love Life Meter"
              style={{ '--ly-pos': '50% 40%' }}
              fetchPriority="high"
            />
          </picture>
        </div>
      </div></div>
    </section>
  )
}

export default Hero
