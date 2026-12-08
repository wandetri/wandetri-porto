import { caseStudies } from '../data/caseStudies'
import { blogArticles } from '../generated/blogArticles'

function SelectedWork() {
  const cases = caseStudies
    .map((item) => ({ ...item, article: blogArticles.find((article) => article.slug === item.slug) }))
    .filter((item) => item.article)

  return (
    <section className="section selected-work" id="work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Selected work · {cases.length} case studies</p>
          <h2>Selected Work</h2>
        </div>
        <p>Projects with the story behind them: the problem, what I built, and what happened next. From the camera to the browser to iOS.</p>
      </div>
      <div className="case-grid">
        {cases.map((item) => (
          <a className="case-card" href={`/blog/${item.slug}/`} key={item.slug}>
            <span className="case-card-image">
              <img src={item.card || item.article.header || item.article.cover} alt={item.article.headerAlt || item.article.coverAlt} loading="lazy" decoding="async" />
            </span>
            <span className="case-card-meta">{item.medium}</span>
            <strong>{item.title}</strong>
            <span className="case-card-outcome">{item.outcome}</span>
            <span className="case-card-link">Read the case study ↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default SelectedWork
