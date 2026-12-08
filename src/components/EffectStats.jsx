// TikTok Effect House analytics overview, December 2026 (Effect House: "Data updates every 24 hours and may
// differ from data in the TikTok app.").
const totals = [
  { label: 'Views', short: '4.3B', exact: '4,300,567,144' },
  { label: 'Tries', short: '297M', exact: '297,100,212' },
  { label: 'Videos made', short: '6.4M', exact: '6,399,914' },
  { label: 'Likes', short: '156M', exact: '156,098,103' },
]

const mostViewed = [
  { name: 'Word Pyramid', views: '1.4B' },
  { name: 'Taptap Kimetsu no Yaiba', views: '620.3M' },
  { name: 'Cake Language', views: '284M' },
  { name: 'Taptap One Piece', views: '182.4M' },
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
      <div className="effect-stats-top">
        <p className="eyebrow">Most viewed</p>
        <ol>
          {mostViewed.map((item) => (
            <li key={item.name}><span>{item.name}</span><strong>{item.views} views</strong></li>
          ))}
        </ol>
      </div>
      <p className="effect-stats-source">TikTok Effect House analytics, December 2026. Data updates every 24 hours and may differ from the TikTok app.</p>
    </div>
  )
}

export default EffectStats
