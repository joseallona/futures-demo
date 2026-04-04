import { useState, useEffect, useCallback } from 'react'
import Header from './components/Header.jsx'
import TrajectoryPanel from './components/TrajectoryPanel.jsx'
import ScenarioColumn from './components/ScenarioColumn.jsx'
import UpdateModal from './components/UpdateModal.jsx'
import ActivityFeed from './components/ActivityFeed.jsx'
import Calendar from './components/Calendar.jsx'

function computeScores(scenarios) {
  const scores = {}
  for (const [id, scenario] of Object.entries(scenarios)) {
    const statusWeight = { watching: 0, emerging: 0.5, triggered: 1, confirmed: 1.5, dismissed: 0 }
    const confirmingWeight = { watching: 0, emerging: 1, triggered: 2, confirmed: 3, dismissed: 0 }
    const maxLeading = (scenario.signals.leading?.length || 0) * 1.5
    const maxConfirming = (scenario.signals.confirming?.length || 0) * 3
    const max = maxLeading + maxConfirming
    if (max === 0) { scores[id] = 0; continue }
    const leadingScore = (scenario.signals.leading || []).reduce((sum, s) => sum + (statusWeight[s.status] || 0), 0)
    const confirmingScore = (scenario.signals.confirming || []).reduce((sum, s) => sum + (confirmingWeight[s.status] || 0), 0)
    scores[id] = Math.round(((leadingScore + confirmingScore) / max) * 100)
  }
  return scores
}

export default function App() {
  const [data, setData] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [editingSignal, setEditingSignal] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    const res = await fetch('/api/data')
    const json = await res.json()
    setData(json)
    setLoading(false)
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const handleUpdate = async (signalId, status, note, sourceUrl) => {
    await fetch(`/api/signals/${signalId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, note, sourceUrl })
    })
    setEditingSignal(null)
    await fetchData()
  }

  if (loading) return <div className="loading">Loading monitor...</div>

  const scores = computeScores(data.signals.scenarios)
  const scenarios = Object.values(data.signals.scenarios)
  const leadingScenario = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]

  return (
    <div className="app">
      <Header scores={scores} leadingScenario={leadingScenario} logs={data.logs} />

      <nav className="tabs">
        {['dashboard', 'timeline', 'calendar'].map(tab => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </nav>

      <div className="tab-content">
        {activeTab === 'dashboard' && (
          <>
            <TrajectoryPanel scenarios={data.signals.scenarios} scores={scores} />
            <div className="dashboard-body">
              <div className="scenario-grid">
                {scenarios.map(scenario => (
                  <ScenarioColumn
                    key={scenario.id}
                    scenario={scenario}
                    score={scores[scenario.id]}
                    onEditSignal={setEditingSignal}
                  />
                ))}
              </div>
              <ActivityFeed logs={data.logs} scenarios={data.signals.scenarios} limit={20} />
            </div>
          </>
        )}
        {activeTab === 'timeline' && (
          <ActivityFeed logs={data.logs} scenarios={data.signals.scenarios} full />
        )}
        {activeTab === 'calendar' && <Calendar />}
      </div>

      {editingSignal && (
        <UpdateModal
          signal={editingSignal}
          onSave={handleUpdate}
          onClose={() => setEditingSignal(null)}
        />
      )}
    </div>
  )
}
