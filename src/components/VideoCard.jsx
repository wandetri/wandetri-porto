import LoopVideo, { useHoverPlay } from './LoopVideo'

const playCue = (
  <span className="play-cue" aria-hidden="true"><svg viewBox="0 0 18 18"><path d="M4.5 2.6v12.8c0 .8.9 1.3 1.6.9l10.3-6.4c.6-.4.6-1.3 0-1.7L6.1 1.7c-.7-.4-1.6.1-1.6.9Z" fill="currentColor" /></svg></span>
)

const captureAlt = (effect) => `${effect.title} running in the TikTok camera`

// A linked capture on its own (awards, brands): the frame is the link; a click opens the clip dialog.
export function CaptureFrame({ effect, onSelect, className = 'span-3' }) {
  const { ref, handlers } = useHoverPlay()
  const open = (event) => {
    event.preventDefault()
    onSelect(effect)
  }
  return (
    <a className={`frame frame--photo capture m-zoom ${className}`} href={effect.video} onClick={open} aria-label={`Play ${effect.title}`} {...handlers}>
      <LoopVideo videoRef={ref} src={effect.video} poster={effect.poster} alt={captureAlt(effect)} />
      {playCue}
    </a>
  )
}

// An open card (cards.md): the capture as its picture, the name and one line under it. The card links to
// the clip itself; a click opens the clip with its details in the project dialog instead.
function VideoCard({ effect, onSelect, className = 'span-3' }) {
  const { ref, handlers } = useHoverPlay()

  const open = (event) => {
    event.preventDefault()
    onSelect(effect)
  }

  return (
    <a className={`card card--open effect-card ${className}`} href={effect.video} onClick={open} {...handlers}>
      <div className="frame frame--photo capture">
        <LoopVideo videoRef={ref} src={effect.video} poster={effect.poster} alt={captureAlt(effect)} />
        {playCue}
      </div>
      <h3>{effect.title}</h3>
      <p>{effect.blurb}</p>
    </a>
  )
}

export default VideoCard
