import LoopVideo from './LoopVideo'

function CapCutVfxTile({ item }) {
  return (
    <div className={`capcut-vfx-tile ${item.featured ? 'is-featured' : ''}`}>
      <LoopVideo
        className="capcut-vfx-film"
        src={item.video}
        poster={item.poster}
        label={`${item.title} — ${item.type} preview`}
      />
      <span className="capcut-vfx-overlay">
        <small>{item.type}</small>
        <strong>{item.title}</strong>
      </span>
    </div>
  )
}

export default CapCutVfxTile
