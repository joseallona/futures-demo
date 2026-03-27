import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const COLORS = { A: '#ef4444', B: '#3b82f6', C: '#22c55e', D: '#f97316' }

export default function TrajectoryPanel({ scenarios, scores }) {
  const data = Object.values(scenarios).map(s => ({
    name: s.id,
    fullName: s.name,
    score: scores[s.id] || 0,
    color: COLORS[s.id]
  }))

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload?.length) {
      const d = payload[0].payload
      return (
        <div className="chart-tooltip">
          <div style={{ color: d.color, fontWeight: 600 }}>{d.fullName}</div>
          <div>{d.score}% emergence</div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="trajectory-panel">
      <div className="trajectory-header">
        <h2>Scenario Trajectory</h2>
        <span className="trajectory-note">Based on triggered and confirmed signals</span>
      </div>
      <div className="trajectory-chart">
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={data} margin={{ top: 8, right: 24, bottom: 8, left: 0 }} barSize={40}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Bar dataKey="score" radius={[4, 4, 0, 0]}>
              {data.map(entry => <Cell key={entry.name} fill={entry.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="scenario-legend">
        {Object.values(scenarios).map(s => (
          <div key={s.id} className="legend-item">
            <span className="legend-dot" style={{ background: COLORS[s.id] }} />
            <span className="legend-id">{s.id}</span>
            <span className="legend-name">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
