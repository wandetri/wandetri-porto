const credentials = [
  { icon: '✦', label: 'TikTok Effect House Ambassador', tone: 'var(--pink)' },
  { icon: '▶', label: 'CapCut VFX Creator', tone: 'var(--sky)' },
  { icon: '◎', label: 'YouTube Effect Maker Creator', tone: 'var(--orange)' },
  { icon: '🏆', label: 'Winner — TikTok Effect House × Genshin Impact', tone: 'var(--yellow)' },
]

function About() {
  return (
    <section className="p-section p-about" id="about">
      <div className="p-about-intro">
        <span className="p-chip p-chip--lime">03 · About</span>
        <h2>Playful ideas, <em>crafted in real time.</em></h2>
        <p className="p-about-lead">Wande Tricada is an Interactive AR & VFX Creator making playful, visual and shareable effects for TikTok Effect House, YouTube Effect Maker and CapCut.</p>
        <p>His work mixes interaction design, game mechanics, real-time effects, motion graphics and social play — effects people want to try, then send to a friend.</p>
      </div>
      <ul className="p-creds" aria-label="Credentials">
        {credentials.map((item) => (
          <li className="p-cred" style={{ '--tone': item.tone }} key={item.label}>
            <span className="p-cred-icon" aria-hidden="true">{item.icon}</span>
            <strong>{item.label}</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default About
