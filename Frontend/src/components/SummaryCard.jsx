export default function SummaryCard({ label, value, hint, icon: Icon, tone = 'default' }) {
  return (
    <div className="summary-card">
      <div>
        <div className="summary-card-label">{label}</div>
        <div className="summary-card-value">{value}</div>
        {hint ? <div className="summary-card-hint">{hint}</div> : null}
      </div>
      {Icon ? (
        <div className={`summary-card-icon ${tone === 'warning' ? 'warning' : ''}`}>
          <Icon />
        </div>
      ) : null}
    </div>
  )
}
