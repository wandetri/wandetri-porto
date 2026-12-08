const links = [
  ['Email', 'hi@wandetri.com', 'mailto:hi@wandetri.com'],
  ['TikTok', '@wandetri', 'https://www.tiktok.com/@wandetri'],
]

function Contact() {
  return (
    <section className="section contact" id="contact">
      <p className="eyebrow">Contact</p>
      <h2>Have an effect, a campaign<br /><em>or an app in mind?</em></h2>
      <p className="contact-intro">Tell me what you are making, where it will live and when it launches. I build with brands, communities and teams.</p>
      <div className="contact-links">
        {links.map(([label, value, href]) => (
          <a href={href} key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Contact
