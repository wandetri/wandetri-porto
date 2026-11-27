import { capcutVfxItems } from '../data/effects'
import LoopVideo, { useHoverPlay } from './LoopVideo'

// A tile plays on hover; a click opens the clip in the dialog (after the 21st.dev gallery-with-lightbox idea).
function VfxTile({ item, onSelect }) {
  const { ref, handlers } = useHoverPlay()
  const open = (event) => {
    event.preventDefault()
    onSelect({ title: item.title, platform: 'CapCut VFX template', description: item.type, video: item.video, poster: item.poster })
  }
  return (
    <a className="wall__tile m-zoom" href={item.video} aria-label={`Play ${item.title}, ${item.type}`} onClick={open} {...handlers}>
      <LoopVideo videoRef={ref} src={item.video} poster={item.poster} alt={`${item.title}, a CapCut ${item.type.toLowerCase()} template`} className="wall__img" />
    </a>
  )
}

// The dark band (rhythm dark-band): one section on the inverse ground, holding the strongest visual.
function CapCutVfxLibrary({ onSelect }) {
  return (
    <section className="section ground-inverse" id="vfx" aria-labelledby="vfx-h">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <h2 id="vfx-h">CapCut VFX library</h2>
            <p>{capcutVfxItems.length} of the hundreds of templates Wande has published in the CapCut VFX Creator Program. Hover a tile to play it.</p>
          </div>
        </div>
        <div className="wall">
          {capcutVfxItems.map((item) => <VfxTile item={item} onSelect={onSelect} key={item.id} />)}
        </div>
      </div>
    </section>
  )
}

export default CapCutVfxLibrary
