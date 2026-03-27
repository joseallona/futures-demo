import { useState, useEffect } from 'react'

const CALENDAR_ITEMS = {
  monthly: [
    { id: 'm1', text: 'ClinicalTrials.gov — Phase 2/3 longevity trial updates', link: 'https://clinicaltrials.gov' },
    { id: 'm2', text: 'Biotech M&A activity in aging/reprogramming space', link: null },
    { id: 'm3', text: 'Longevity clinic pricing indexes (Switzerland, UAE, Singapore)', link: null },
    { id: 'm4', text: 'arXiv/bioRxiv — new preprints on epigenetic reprogramming', link: null },
  ],
  quarterly: [
    { id: 'q1', text: 'FDA/EMA regulatory announcements in longevity/aging category', link: null },
    { id: 'q2', text: 'Patent filings in epigenetics/senolytics (USPTO, EPO)', link: 'https://patents.google.com' },
    { id: 'q3', text: 'Political party platform changes — longevity equity mentions', link: null },
    { id: 'q4', text: 'Investment flows: fundamental research vs. protocol products', link: null },
    { id: 'q5', text: 'Longevity scientist publication rate changes (academia → clinics)', link: null },
  ],
  annual: [
    { id: 'a1', text: 'WHO Global Health Observatory — healthy life expectancy data', link: 'https://www.who.int/data/gho' },
    { id: 'a2', text: 'Biological age gap across income quartiles (where published)', link: null },
    { id: 'a3', text: 'Public trust surveys in longevity science (Pew, YouGov)', link: null },
    { id: 'a4', text: 'TAME trial and successor results review', link: null },
    { id: 'a5', text: 'Full scenario indicator dashboard review and reassessment', link: null },
  ],
  eventDriven: [
    { id: 'e1', text: 'Any Phase 3 longevity trial readout → immediate scenario reassessment', urgent: true },
    { id: 'e2', text: 'Any epigenetic reprogramming human data publication → emergency review', urgent: true },
    { id: 'e3', text: 'Major longevity IP licensing decision (open vs. exclusive) → strategy pivot decision', urgent: true },
    { id: 'e4', text: 'Government longevity equity legislation introduced anywhere', urgent: false },
    { id: 'e5', text: 'High-profile longevity adverse event in news', urgent: true },
  ]
}

export default function Calendar() {
  const storageKey = `longevity-calendar-${new Date().getFullYear()}-${new Date().getMonth()}`
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) || '{}') } catch { return {} }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(checked))
  }, [checked, storageKey])

  const toggle = id => setChecked(prev => ({ ...prev, [id]: !prev[id] }))

  const Section = ({ title, items, showCheckboxes = true }) => (
    <div className="calendar-section">
      <h3 className="calendar-section-title">{title}</h3>
      {items.map(item => (
        <div key={item.id} className={`calendar-item ${checked[item.id] ? 'checked' : ''} ${item.urgent ? 'urgent' : ''}`}>
          {showCheckboxes && (
            <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} />
          )}
          <span className="calendar-item-text">{item.text}</span>
          {item.link && (
            <a href={item.link} target="_blank" rel="noreferrer" className="calendar-link">↗</a>
          )}
          {item.urgent && <span className="urgent-badge">URGENT</span>}
        </div>
      ))}
    </div>
  )

  const periodicItems = [
    ...CALENDAR_ITEMS.monthly,
    ...CALENDAR_ITEMS.quarterly,
    ...CALENDAR_ITEMS.annual
  ]
  const total = periodicItems.length
  const done = periodicItems.filter(i => checked[i.id]).length

  return (
    <div className="calendar">
      <div className="calendar-header">
        <h2>Monitoring Calendar</h2>
        <div className="calendar-progress">
          <span>{done}/{total} periodic checks complete this period</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
          </div>
        </div>
      </div>
      <div className="calendar-grid">
        <Section title="Monthly" items={CALENDAR_ITEMS.monthly} />
        <Section title="Quarterly" items={CALENDAR_ITEMS.quarterly} />
        <Section title="Annual" items={CALENDAR_ITEMS.annual} />
        <Section title="Event-Driven Triggers" items={CALENDAR_ITEMS.eventDriven} showCheckboxes={false} />
      </div>
    </div>
  )
}
