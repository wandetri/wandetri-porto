import VideoCard from './VideoCard'

function VideoGrid({ effects, onSelect }) {
  return (
    <div className="grid">
      {effects.map((effect) => (
        <VideoCard effect={effect} onSelect={onSelect} key={effect.id} />
      ))}
    </div>
  )
}

export default VideoGrid
