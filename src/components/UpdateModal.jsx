import { useState } from 'react'

const STATUSES = ['watching', 'emerging', 'triggered', 'confirmed', 'dismissed']

export default function UpdateModal({ signal, onSave, onClose }) {
  const [status, setStatus] = useState(signal.status)
  const [note, setNote] = useState('')
  const [sourceUrl, setSourceUrl] = useState(signal.sourceUrl || '')

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3>Update Signal</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <div className="signal-text modal-signal-text">{signal.text}</div>
          <div className="modal-source">{signal.source}</div>

          <label className="modal-label">Status</label>
          <div className="status-options">
            {STATUSES.map(s => (
              <button
                key={s}
                className={`status-option ${status === s ? 'selected' : ''}`}
                data-status={s}
                onClick={() => setStatus(s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>

          <label className="modal-label">Source URL (optional)</label>
          <input
            className="modal-input"
            type="url"
            value={sourceUrl}
            onChange={e => setSourceUrl(e.target.value)}
            placeholder="https://..."
          />

          <label className="modal-label">Note (optional)</label>
          <textarea
            className="modal-textarea"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Add context or observation..."
            rows={3}
          />

          {signal.notes && (
            <div className="modal-existing-notes">
              <span className="modal-label">Previous notes: </span>{signal.notes}
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={() => onSave(signal.id, status, note, sourceUrl)}>
            Save Update
          </button>
        </div>
      </div>
    </div>
  )
}
