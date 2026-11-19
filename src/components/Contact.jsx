const links = [
  ['Email', 'hi@wandetri.com', 'mailto:hi@wandetri.com'],
  ['TikTok', '@wandetri', 'https://www.tiktok.com/@wandetri'],
]

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="contact-cta">
        <p className="eyebrow">Contact · Commissions & collaborations</p>
        <h2>Let’s build an effect<br /><em>people want to share.</em></h2>
        <p>Branded AR filters, campaign mini-games, and CapCut VFX — from concept to a published effect.</p>
        <a className="button button-primary contact-button" href="mailto:hi@wandetri.com">Start a project <span aria-hidden="true">↗</span></a>
      </div>
      <div className="contact-links">
        {links.map(([label, value, href]) => (
          <a href={href} key={label} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
            <span>{label}</span>
            <strong>{value}</strong>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Contact
