import GrainPanel from './GrainPanel'
import LoopVideo from './LoopVideo'

const phones = [
  { video: 'videos/cake-language.mp4', poster: 'posters/frames/cake-language.jpg', label: 'Cake Language effect preview' },
  { video: 'videos/genshin-reaction-quiz.mp4', poster: 'posters/frames/genshin-reaction-quiz.jpg', label: 'Genshin Reaction Quiz effect preview' },
  { video: 'videos/my-HSR-valentine.mp4', poster: 'posters/frames/my-HSR-valentine.jpg', label: 'My HSR Valentine effect preview' },
]

function Hero() {
  return (
    <section className="p-hero" id="top">
      <div className="p-hero-copy">
        <span className="p-chip p-chip--lime">✦ Wande Tricada · AR & VFX Creator · Indonesia</span>
        <h1>
          I make <span className="p-mark p-mark--pink">AR effects</span> people can’t stop <span className="p-mark p-mark--sky">playing.</span>
        </h1>
        <p className="p-hero-lead">
          Hi, I’m <strong>Wande</strong> — I design games, quizzes and real-time VFX for <strong>TikTok Effect House</strong>, <strong>CapCut</strong> and <strong>YouTube Effect Maker</strong>.
        </p>
        <div className="p-hero-actions">
          <a className="p-btn p-btn--pink" href="#works">See the effects <span aria-hidden="true">↓</span></a>
          <a className="p-btn p-btn--paper" href="#contact">Work with me</a>
        </div>
        <ul className="p-hero-proof" aria-label="Recognition">
          <li className="p-chip">🏆 1st place · Genshin Impact × Effect House</li>
          <li className="p-chip">🥈 2nd place · Honkai: Star Rail challenge</li>
          <li className="p-chip">TikTok Effect House Ambassador</li>
        </ul>
      </div>

      <div className="p-stage">
        <GrainPanel className="p-stage-panel" />
        {phones.map((phone, index) => (
          <div className={`p-phone p-phone--${index + 1}`} key={phone.video}>
            <LoopVideo src={phone.video} poster={phone.poster} label={phone.label} />
          </div>
        ))}
        <span className="p-chip p-chip--yellow p-float p-float--a" aria-hidden="true">★ 2× challenge winner</span>
        <span className="p-chip p-chip--lime p-float p-float--b" aria-hidden="true">Tap to play ✦</span>
      </div>
    </section>
  )
}

export default Hero
