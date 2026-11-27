import { CaptureFrame } from './VideoCard'

const clients = {
  7: 'For TikTok Go by Tokopedia',
  8: 'For TikTok Shop Indonesia',
}

// split-text-left: the h2 and the two commissions as ruled rows on the left, their captures on the right.
function Commissions({ commissions, onSelect }) {
  return (
    <section className="section" id="brands" aria-labelledby="brands-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5">
            <div className="section-head">
              <h2 id="brands-h">Effects made for Tokopedia and TikTok Shop</h2>
              <p>Two paid campaign effects for shoppers in Indonesia, each a game played in the TikTok camera.</p>
            </div>
            <dl className="rows brands">
              {commissions.map((effect) => (
                <div className="rows__row" key={effect.id}>
                  <dt>{effect.title}</dt>
                  <dd>{clients[effect.id]}. {effect.blurb}</dd>
                </div>
              ))}
            </dl>
          </div>
          {commissions.map((effect, index) => (
            <CaptureFrame effect={effect} onSelect={onSelect} className={index === 0 ? 'span-3 start-7 brand__frame' : 'span-3 brand__frame'} key={effect.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Commissions
