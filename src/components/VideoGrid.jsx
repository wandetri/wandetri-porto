import VideoCard from './VideoCard'

export const tones = ['var(--pink)', 'var(--sky)', 'var(--lime)', 'var(--orange)', 'var(--violet)', 'var(--yellow)', 'var(--mint)', '#ffa8cf']

function VideoGrid({ effects, onSelect }) {
  return (
    <div className="p-effects">
      {effects.map((effect, index) => (
        <VideoCard
          effect={effect}
          index={index}
          tone={tones[index % tones.length]}
          onSelect={onSelect}
          key={effect.id}
        />
      ))}
    </div>
  )
}

export default VideoGrid
