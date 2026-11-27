// The page's one effect family: the kit's grain-gradient ground (assets/effects/grain-gradient), mounted by
// system.js from data-fx (effects-usage.md: never from a page script) as the platform cards' panels.
// Outside the hero it is drawn once and held still.
// The page's own plum and pink, so the panels read as the brand rather than the kit's sand ground.
const palette = JSON.stringify({ bg: '#2a1022', surface: '#5a1d44', ink: '#ffffff', muted: '#c9a3b8', accent: '#ff488b', accentInk: '#0d060b' })

function GrainPanel({ children, seed }) {
  return (
    <div className="panel" data-fx="grain-gradient" data-fx-seed={seed} data-fx-palette={palette}>
      {children}
    </div>
  )
}

export default GrainPanel
