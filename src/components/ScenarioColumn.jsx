import SignalCard from './SignalCard.jsx'

const STATUS_ORDER = ['confirmed', 'triggered', 'emerging', 'watching', 'dismissed']

function sortByStatus(signals) {
  return [...signals].sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status))
}

export default function ScenarioColumn({ scenario, score, onEditSignal }) {
  const activeSignals = [
    ...(scenario.signals.leading || []),
    ...(scenario.signals.confirming || [])
  ].filter(s => s.status !== 'watching' && s.status !== 'dismissed').length

  return (
    <div className="scenario-column">
      <div className="scenario-header" style={{ borderTopColor: scenario.color }}>
        <div className="scenario-header-top">
          <div>
            <div className="scenario-id" style={{ color: scenario.color }}>{scenario.id}</div>
            <div className="scenario-name">{scenario.name}</div>
            <div className="scenario-subtitle">{scenario.subtitle}</div>
          </div>
          <div className="scenario-score-badge" style={{ borderColor: scenario.color, color: scenario.color }}>
            {score}%
          </div>
        </div>
        {activeSignals > 0 && (
          <div className="scenario-active-count" style={{ color: scenario.color }}>
            {activeSignals} active signal{activeSignals !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      <div className="signal-section">
        <div className="signal-section-label">Leading Indicators</div>
        {sortByStatus(scenario.signals.leading || []).map(signal => (
          <SignalCard key={signal.id} signal={signal} onClick={() => onEditSignal(signal)} />
        ))}
      </div>

      <div className="signal-section">
        <div className="signal-section-label">Confirming Indicators</div>
        {sortByStatus(scenario.signals.confirming || []).map(signal => (
          <SignalCard key={signal.id} signal={signal} onClick={() => onEditSignal(signal)} />
        ))}
      </div>

      <div className="trigger-points">
        <div className="trigger-label">Trigger Points</div>
        {(scenario.triggerPoints || []).map((tp, i) => (
          <div key={i} className="trigger-item">{tp}</div>
        ))}
      </div>
    </div>
  )
}
