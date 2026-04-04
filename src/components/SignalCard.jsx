const STATUS_CONFIG = {
  watching:  { label: 'Watching',  color: '#64748b' },
  emerging:  { label: 'Emerging',  color: '#eab308' },
  triggered: { label: 'Triggered', color: '#f97316' },
  confirmed: { label: 'Confirmed', color: '#22c55e' },
  dismissed: { label: 'Dismissed', color: '#374151' }
}

export default function SignalCard({ signal, onClick }) {
  const config = STATUS_CONFIG[signal.status] || STATUS_CONFIG.watching

  return (
    <div className={`signal-card status-${signal.status}`} onClick={onClick} title="Click to update">
      <div className="signal-card-top">
        <span className="signal-status-dot" style={{ background: config.color }} />
        <span className="status-badge" style={{ background: config.color + '22', color: config.color, border: `1px solid ${config.color}44` }}>
          {config.label}
        </span>
      </div>
      <div className="signal-text">{signal.text}</div>
      <div className="signal-source">
        {signal.sourceUrl
          ? <a href={signal.sourceUrl} target="_blank" rel="noreferrer" className="signal-source-link" onClick={e => e.stopPropagation()}>{signal.source}</a>
          : signal.source}
      </div>
      {signal.notes && <div className="signal-notes">{signal.notes}</div>}
      {signal.lastUpdated && (
        <div className="signal-updated">
          Updated {new Date(signal.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
      )}
    </div>
  )
}
