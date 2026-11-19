import LoopVideo from './LoopVideo'

export const badgeIcon = { winner: '🏆', commissioned: '🤝' }

function VideoCard({ effect, index, tone, onSelect }) {
  return (
    <button
      type="button"
      className="p-effect"
      style={{ '--tone': tone }}
      onClick={() => onSelect({ ...effect, tone })}
      aria-label={`${effect.title} — view details`}
    >
      <span className="p-effect-screen">
        <LoopVideo src={effect.video} poster={effect.poster} label={`${effect.title} preview`} />
        <span className="p-chip p-effect-num">{String(index + 1).padStart(2, '0')}</span>
      </span>
      {effect.badgeType && (
        <span className={`p-chip ${effect.badgeType === 'winner' ? 'p-chip--yellow' : ''} p-effect-badge`} title={effect.badgeDetail}>
          {badgeIcon[effect.badgeType]} {effect.badgeLabel}
        </span>
      )}
      <span className="p-effect-body">
        <strong>{effect.title}</strong>
        <span className="p-effect-desc">{effect.description}</span>
        <span className="p-effect-tags">
          {effect.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </span>
        <span className="p-effect-cta">View details →</span>
      </span>
    </button>
  )
}

export default VideoCard
