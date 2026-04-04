const SCENARIO_COLORS = { A: '#ef4444', B: '#3b82f6', C: '#22c55e', D: '#f97316' }
const STATUS_COLORS = {
  watching: '#64748b', emerging: '#eab308', triggered: '#f97316',
  confirmed: '#22c55e', dismissed: '#374151'
}

function buildSignalMap(scenarios) {
  const map = {}
  if (!scenarios) return map
  for (const scenario of Object.values(scenarios)) {
    for (const type of ['leading', 'confirming']) {
      for (const signal of scenario.signals[type] || []) {
        map[signal.id] = signal.text
      }
    }
  }
  return map
}

export default function ActivityFeed({ logs, scenarios, limit, full }) {
  const signalMap = buildSignalMap(scenarios)
  const displayed = limit ? logs.slice(0, limit) : logs

  return (
    <div className={`activity-feed ${full ? 'activity-feed-full' : ''}`}>
      <div className="feed-header">
        <h3>Activity Feed</h3>
        <span className="feed-count">{logs.length} update{logs.length !== 1 ? 's' : ''}</span>
      </div>
      {displayed.length === 0 ? (
        <div className="feed-empty">
          No signal updates yet. Click any signal card to record a status change.
        </div>
      ) : (
        <div className="feed-list">
          {displayed.map(entry => (
            <div key={entry.id} className="log-entry">
              <div className="log-entry-top">
                <span className="log-scenario" style={{ color: SCENARIO_COLORS[entry.scenarioId] }}>
                  Scenario {entry.scenarioId}
                </span>
                <span className="log-time">
                  {new Date(entry.timestamp).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric'
                  })}
                </span>
              </div>
              <div className="log-signal-text">{signalMap[entry.signalId] || entry.signalId}</div>
              <div className="log-transition">
                <span style={{ color: STATUS_COLORS[entry.previousStatus] }}>{entry.previousStatus}</span>
                <span className="log-arrow">→</span>
                <span style={{ color: STATUS_COLORS[entry.newStatus], fontWeight: 600 }}>{entry.newStatus}</span>
              </div>
              {entry.note && <div className="log-note">"{entry.note}"</div>}
              {entry.sourceUrl && (
                <a href={entry.sourceUrl} target="_blank" rel="noreferrer" className="log-source-link">
                  View source ↗
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
