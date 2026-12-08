// TikTok Effect House analytics overview, December 2026 (Effect House: "Data updates every 24 hours and may
// differ from data in the TikTok app.").
const totals = [
  { label: 'Views', short: '4.3B', exact: '4,300,567,144' },
  { label: 'Tries', short: '297M', exact: '297,100,212' },
  { label: 'Videos made', short: '6.4M', exact: '6,399,914' },
  { label: 'Likes', short: '156M', exact: '156,098,103' },
]

function EffectStats() {
  return (
    <div className="effect-stats">
      <dl className="effect-stats-totals" aria-label="TikTok effect totals">
        {totals.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd><strong>{item.short}</strong><span>{item.exact}</span></dd>
          </div>
        ))}
      </dl>
      <p className="effect-stats-source">TikTok Effect House analytics, December 2026. Data updates every 24 hours and may differ from the TikTok app.</p>
    </div>
  )
}

export default EffectStats
