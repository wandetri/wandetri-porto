const credentials = [
  ['01', 'Apple Developer Academy, Cohort 2026'],
  ['02', 'TikTok Effect House Ambassador'],
  ['03', '1st place, TikTok Effect House × Genshin Impact Challenge'],
  ['04', '2nd place, Honkai: Star Rail Effect Challenge'],
  ['05', 'CapCut VFX Creator'],
  ['06', 'YouTube Effect Maker Creator'],
]

function About() {
  return (
    <section className="section about" id="about">
      <div className="about-title">
        <p className="eyebrow">About</p>
        <h2>Playful ideas.<br /><em>Real problems.</em></h2>
      </div>
      <div className="about-copy">
        <p className="about-lead">Wande Tricada builds interactive experiences that make things playful or clear: AR games people play in their camera, websites that make complex topics easy to explore, and tools that remove everyday friction.</p>
        <p>His work spans TikTok Effect House, Instagram AR, CapCut, YouTube Effect Maker, the web and iOS. It ranges from campaign games for Tokopedia and TikTok Shop to interactive websites like GeoWise, a browser tool that made COVID-19 vaccination centers faster, and Katase, an iOS companion for a board game. The common thread: meet people where they already are, and make the experience worth sharing.</p>
        <div className="credential-list">
          {credentials.map(([number, label]) => (
            <div className="credential" key={label}>
              <span>{number}</span>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
