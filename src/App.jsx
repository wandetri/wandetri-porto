import { useEffect, useState } from 'react'
import './home.css'
import About from './components/About'
import BlogArticle from './components/BlogArticle'
import BlogIndex from './components/BlogIndex'
import CapCutVfxLibrary from './components/CapCutVfxLibrary'
import Commissions from './components/Commissions'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import NotFound from './components/NotFound'
import ProjectModal from './components/ProjectModal'
import VideoGrid from './components/VideoGrid'
import { effects } from './data/effects'
import { blogArticles } from './generated/blogArticles'

/*
  tasteskill 2.5.1 build: the plan.
  1. kind: gaming (page type software, site-kind gaming); the client's own effect captures are its in-engine footage.
  2. deal: hero product (photo, then film, re-dealt: no 1920px photograph; the film's boxed words read as a dialog,
     so the client asked for another hero) with key art composed from five captures · palette
     plum-black-pink (a near-black ground and a hot pink accent, the night-mode look of the fandom and game
     communities these effects are made for) · type epilogue (sora and archivo failed hero-lines at 390) · radius soft · ground sand · nav-mega · footer-dark ·
     close-type · rhythm dark-band · buttons solid · mark wordmark · effect grain-gradient (named by the client;
     the deal printed gradient-mesh) · moment liquid-type (one moment: seven sections).
  screens: hero 1 (key art) · platforms 1 (the effect, in the one [data-visual] frame) · effects 1 · awards 1
  (liquid-type statement) · brands 1 · vfx 1 (the dark band, on the inverse ground) · footer.closing 1.
*/

const kitScripts = ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js']

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null)

  // The kit's scripts read the finished page, so they load once React has rendered it.
  useEffect(() => {
    kitScripts.forEach((src) => import(/* @vite-ignore */ new URL(src, window.location.origin).href))
  }, [])

  const community = effects.filter((effect) => effect.group === 'community')
  const winners = effects.filter((effect) => effect.group === 'winner')
  const commissions = effects.filter((effect) => effect.group === 'commission')

  return (
    <>
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top">wandetri</a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#effects">Effects <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">Games</p>
                    <a href="#effects">Hidden Maze<span>Memorise the path, then escape</span></a>
                    <a href="#awards">Genshin Reaction Quiz<span>Match elements to reactions</span></a>
                    <a href="#brands">Pesta Rasa Akhir Tahun<span>Catch dishes against the clock</span></a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Generators</p>
                    <a href="#effects">Cake Language<span>Your name as a cake</span></a>
                    <a href="#effects">Genshin Twin<span>Your Teyvat birthday twin</span></a>
                    <a href="#awards">My HSR Valentine<span>Your Star Rail valentine</span></a>
                  </div>
                  <a className="menu-card span-3 start-10" href="#brands">
                    <div className="panel"><img loading="lazy" className="frame__img" src="posters/frames/pesta-rasa-akhir-tahun-360.jpg" width="360" height="640" alt="Pesta Rasa Akhir Tahun running on TikTok, festive dishes falling toward the player" /></div>
                    <span className="t-card">Made for Tokopedia</span>
                    <span className="t-small muted">A campaign game for TikTok Go</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href="#awards">Awards</a></div>
            <div className="nav__item"><a className="nav__link" href="#brands">Brands</a></div>
            <div className="nav__item"><a className="nav__link" href="#vfx">VFX</a></div>
            <div className="nav__item"><a className="nav__link" href="/blog/">Blog</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="mailto:hi@wandetri.com?subject=Effect%20request">Request an effect</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <Hero />
        <About />
        <section className="section" id="effects" aria-labelledby="effects-h">
          <div className="wrap">
            <div className="section-head section-head--row">
              <div>
                <h2 id="effects-h">TikTok effects for fan communities</h2>
                <p>Generators and games people film themselves with.</p>
              </div>
            </div>
            <VideoGrid effects={community} onSelect={setSelectedProject} />
          </div>
        </section>
        <Highlights winners={winners} onSelect={setSelectedProject} />
        <Commissions commissions={commissions} onSelect={setSelectedProject} />
        <CapCutVfxLibrary onSelect={setSelectedProject} />
      </main>

      <Contact />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  )
}

function App() {
  const parts = window.location.pathname.split('/').filter(Boolean)
  const blogPosition = parts.indexOf('blog')

  if (blogPosition !== -1) {
    const slug = parts[blogPosition + 1]
    if (!slug) return <BlogIndex articles={blogArticles} />
    const article = blogArticles.find((item) => item.slug === slug)
    return article ? <BlogArticle article={article} /> : <NotFound />
  }

  return <Portfolio />
}

export default App
