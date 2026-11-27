import GrainPanel from './GrainPanel'

const platforms = [
  { name: 'TikTok Effect House', icon: 'tiktok', role: 'Ambassador. Quiz games, generators and character filters.' },
  { name: 'CapCut', icon: null, role: 'VFX Creator Program. Transitions, glitches and particle templates.' },
  { name: 'YouTube Effect Maker', icon: 'youtube', role: 'Creator. Effects for YouTube Shorts.' },
]

// Three cards on the grid lines, each a grain panel holding the platform's real mark (CapCut has no
// mark in the permitted icon sets, so its name is set in type: icons.md).
function About() {
  return (
    <section className="section" id="platforms" aria-labelledby="platforms-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="platforms-h">Effects for TikTok, CapCut and YouTube</h2>
          <p>Wande Tricada builds interactive effects as a TikTok Effect House Ambassador and publishes VFX in the CapCut VFX Creator Program.</p>
        </div>
        <div className="grid platforms">
          {platforms.map((platform, index) => (
            <div className="card span-4 m-nolift" key={platform.name}>
              <h3>{platform.name}</h3>
              <p>{platform.role}</p>
              <GrainPanel seed={27 + index * 11}>
                {platform.icon
                  ? <img loading="lazy" className="ic platforms__icon" data-icon={platform.icon} src={`assets/icons/${platform.icon}.svg`} alt={platform.name} width="72" height="72" />
                  : <span className="platforms__word" role="img" aria-label="CapCut">CapCut</span>}
              </GrainPanel>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
