export default function Header({ scores, leadingScenario, logs }) {
  const scenarioNames = { A: 'Ageless Oligarchy', B: 'Long Middle', C: 'Great Flowering', D: 'Bitter Wait' }
  const scenarioColors = { A: 'var(--scenario-a)', B: 'var(--scenario-b)', C: 'var(--scenario-c)', D: 'var(--scenario-d)' }
  const lastLog = logs[0]
  const lastUpdated = lastLog
    ? new Date(lastLog.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'No updates yet'
  const [leadId, leadScore] = leadingScenario || ['B', 0]

  return (
    <header className="header">
      <div className="header-left">
        <h1>Longevity Scenario Monitor</h1>
        <p className="header-subtitle">2026–2056 · Signal tracking system</p>
      </div>
      <div className="header-right">
        <div className="leading-indicator">
          <span className="leading-label">Leading trajectory</span>
          <span className="leading-name" style={{ color: scenarioColors[leadId] }}>
            {scenarioNames[leadId]}
          </span>
          <span className="leading-score">{leadScore}% emergence</span>
        </div>
        <div className="last-updated">Last signal update: {lastUpdated}</div>
      </div>
    </header>
  )
}
