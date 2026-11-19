import { useEffect, useState } from 'react'
import { GrainGradient } from '@paper-design/shaders-react'

// Adapted from the 21st.dev "grain-gradient-hero-section" component,
// used here as a bright, contained panel behind the hero phones.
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

function GrainPanel({ className }) {
  const reducedMotion = useReducedMotion()

  return (
    <div className={className} aria-hidden="true">
      <GrainGradient
        colorBack="#ff5c9d"
        colors={['#ffd23f', '#ff8a3d', '#a184ff', '#8fdcff']}
        softness={0.85}
        intensity={0.4}
        noise={0.28}
        shape="corners"
        speed={reducedMotion ? 0 : 0.5}
        maxPixelCount={1200 * 1200}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />
    </div>
  )
}

export default GrainPanel
