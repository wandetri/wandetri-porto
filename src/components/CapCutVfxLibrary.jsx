import { capcutVfxItems } from '../data/effects'
import LoopVideo from './LoopVideo'

function CapCutVfxLibrary() {
  return (
    <section className="p-section" id="capcut-library">
      <div className="p-head">
        <div>
          <span className="p-chip p-chip--sky">02 · CapCut VFX Creator Program</span>
          <h2>The VFX playground</h2>
        </div>
        <p>{capcutVfxItems.length} favourites from hundreds of CapCut effects — glitches, paper tears, particles and reveals. Hover to see what each one is.</p>
      </div>
      <div className="p-vfx-grid">
        {capcutVfxItems.map((item) => (
          <figure className="p-vfx" key={item.id}>
            <LoopVideo src={item.video} poster={item.poster} label={`${item.title} — ${item.type} preview`} />
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default CapCutVfxLibrary
