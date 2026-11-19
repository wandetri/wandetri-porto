import { useEffect, useState } from 'react'
import { GrainGradient } from '@paper-design/shaders-react'

// Adapted from the 21st.dev "grain-gradient-hero-section" component.
// Tuned to the site's palette and kept inside the hero (absolute, not fixed).
const palette = {
  colorBack: '#070707',
  colors: ['#123a52', '#2d97b5', '#5b3fa8', '#e54832'],
  softness: 0.7,
  intensity: 0.45,
  noise: 0.32,
  shape: 'corners',
}

const useReducedMotion = () => {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = (event) => setReduced(event.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

function GrainHeroBackground() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="hero-grain" aria-hidden="true">
      <GrainGradient
        {...palette}
        speed={reducedMotion ? 0 : 0.45}
        maxPixelCount={1920 * 1080}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />
    </div>
  )
}

export default GrainHeroBackground
