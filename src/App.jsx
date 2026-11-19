import { useState } from 'react'
import './home.css'
import About from './components/About'
import BlogArticle from './components/BlogArticle'
import BlogIndex from './components/BlogIndex'
import CapCutVfxLibrary from './components/CapCutVfxLibrary'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import NotFound from './components/NotFound'
import ProjectModal from './components/ProjectModal'
import VideoGrid from './components/VideoGrid'
import { effects } from './data/effects'
import { blogArticles } from './generated/blogArticles'

function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <div className="home">
      <header className="p-nav">
        <a className="p-brand" href="#top" aria-label="wandetri home">
          <span className="p-brand-mark" aria-hidden="true">w</span>
          <span>wandetri</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#works">Effects</a>
          <a href="#capcut-library">CapCut VFX</a>
          <a href="#about">About</a>
          <a href="/blog/">Blog</a>
          <a className="p-nav-cta" href="#contact">Work with me</a>
        </nav>
      </header>

      <main className="p-wrap">
        <Hero />
        <Highlights />
        <section className="p-section" id="works">
          <div className="p-head">
            <div>
              <span className="p-chip p-chip--pink">01 · TikTok Effects</span>
              <h2>Play with my effects</h2>
            </div>
            <p>Eight community effects for TikTok — games, quizzes and generators that blend storytelling, real-time VFX and social sharing. Tap any card for the details.</p>
          </div>
          <VideoGrid effects={effects} onSelect={setSelectedProject} />
        </section>
        <CapCutVfxLibrary />
        <About />
        <Contact />
      </main>

      <footer className="p-footer">
        <span>© {new Date().getFullYear()} Wande Tricada · Interactive AR & VFX Creator · Indonesia</span>
        <a href="#top">Back to top ↑</a>
      </footer>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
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
