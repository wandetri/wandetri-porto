import { capcutVfxItems } from '../data/effects'
import CapCutVfxTile from './CapCutVfxTile'

const monthlyAssetStats = [
  { label: 'Uses', value: '4.1M' },
  { label: 'Exports', value: '13.4M' },
  { label: 'Favorited', value: '6.1K' },
]

function CapCutVfxLibrary() {
  return (
    <section className="section capcut-library" id="capcut-library">
      <div className="library-heading">
        <div>
          <p className="eyebrow">CapCut VFX Creator Program · {capcutVfxItems.length} of hundreds</p>
          <h2>CapCut VFX Library</h2>
        </div>
        <p>{capcutVfxItems.length} favourites from the hundreds of VFX templates I have made for the CapCut VFX Creator Program: glitches, paper tears, particles, tunnels and reveals.</p>
      </div>
      <div className="effect-stats">
        <dl className="effect-stats-totals capcut-stats-totals" aria-label="CapCut asset totals over 30 days">
          {monthlyAssetStats.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><strong>{value}</strong></dd>
            </div>
          ))}
        </dl>
        <p className="effect-stats-source">CapCut Data Center · 30-day asset snapshot · December 2026</p>
      </div>
      <div className="capcut-vfx-grid">
        {capcutVfxItems.map((item) => (
          <CapCutVfxTile item={item} key={item.id} />
        ))}
      </div>
    </section>
  )
}

export default CapCutVfxLibrary
