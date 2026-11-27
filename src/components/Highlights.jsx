import { CaptureFrame } from './VideoCard'

const places = {
  2: { place: '1st place', challenge: 'TikTok Effect House × Genshin Impact Challenge' },
  6: { place: '2nd place', challenge: 'Honkai: Star Rail Effect Challenge' },
}

// The awards statement: the dealt moment (liquid-type) on its headline, the two winning effects under it.
function Highlights({ winners, onSelect }) {
  return (
    <section className="section statement" id="awards" data-moment="liquid-type" aria-labelledby="awards-h">
      <div className="wrap">
        <h2 id="awards-h" className="mo-lt__type awards__title">Two effect challenge wins</h2>
        <div className="grid awards">
          {winners.map((effect) => [
            <CaptureFrame effect={effect} onSelect={onSelect} className="span-3 award__frame" key={`frame-${effect.id}`} />,
            <div className="span-3 award__text" key={`text-${effect.id}`}>
              <p className="t-stat">{places[effect.id].place}</p>
              <p>{places[effect.id].challenge}, with {effect.title}.</p>
            </div>,
          ])}
        </div>
      </div>
    </section>
  )
}

export default Highlights
