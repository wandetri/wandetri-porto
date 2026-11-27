import { useRef } from 'react'

// A capture that shows its still frame and plays only while the pointer or the focus is on it, so nothing
// loops by itself (motion.md: anything moving past 5 s needs a pause button).
export function useHoverPlay() {
  const ref = useRef(null)
  const play = () => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!video.getAttribute('src')) video.src = video.dataset.src
    video.currentTime = 0
    video.play().then(() => video.classList.add('is-playing')).catch(() => {})
  }
  const stop = () => {
    const video = ref.current
    if (!video) return
    video.pause()
    video.classList.remove('is-playing')
  }
  return { ref, handlers: { onPointerEnter: play, onPointerLeave: stop, onFocus: play, onBlur: stop } }
}

// The still is a real <img> (it loads, it zooms with the motion layer); the clip lies over it, hidden until it plays.
// A phone capture still (576x1024) also ships at 360 wide; a CapCut still is 200x200.
const isCapture = (poster) => poster.includes('posters/frames/')

function LoopVideo({ videoRef, src, poster, alt = '', className = 'frame__img', sizes = '(max-width: 639px) 165px, 324px' }) {
  const capture = isCapture(poster)
  return (
    <>
      <img
        loading="lazy"
        className={className}
        src={poster}
        srcSet={capture ? `${poster.replace('.jpg', '-360.jpg')} 360w, ${poster} 576w` : undefined}
        sizes={capture ? sizes : undefined}
        width={capture ? 576 : 200}
        height={capture ? 1024 : 200}
        alt={alt}
        decoding="async"
      />
      <video ref={videoRef} className={`${className} loop-video`} data-src={src} muted loop playsInline preload="none" aria-hidden="true" />
    </>
  )
}

export default LoopVideo
