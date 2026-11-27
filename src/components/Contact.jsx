import { blogArticles } from '../generated/blogArticles'

// footer.closing: close-type (row 1) and footer-dark (row 2) in the page's last screen.
function Contact() {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Commission an AR effect for your campaign</h2>
            <p className="t-small muted">Send the brief, the platform and the launch date.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="mailto:hi@wandetri.com?subject=Effect%20request">Request an effect<svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg></a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo footer__mark" href="#top">wandetri</a>
              <p className="footer__lede">Interactive AR effects and VFX, made in Indonesia.</p>
            </div>
            <div className="span-2 footer__col"><h3>Work</h3><ul><li><a href="#effects">Effects</a></li><li><a href="#awards">Awards</a></li><li><a href="#brands">Brands</a></li></ul></div>
            <div className="span-2 footer__col"><h3>VFX</h3><ul><li><a href="#vfx">CapCut library</a></li><li><a href="#platforms">Platforms</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Blog</h3><ul><li><a href="/blog/">All articles</a></li>{blogArticles.slice(0, 2).map((article) => <li key={article.slug}><a href={`/blog/${article.slug}/`}>{article.title.split(':')[0]}</a></li>)}</ul></div>
            <div className="span-2 footer__col"><h3>Contact</h3><ul><li><a href="https://www.tiktok.com/@wandetri" rel="noopener">TikTok</a></li><li><a href="#contact">Contact</a></li></ul></div>
          </div>
          <div className="footer__legal">
            <span>© {new Date().getFullYear()} Wande Tricada. Product names and logos are trademarks of their owners.</span>
            <div className="socials" />
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Contact
