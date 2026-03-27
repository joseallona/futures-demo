import express from 'express'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import cors from 'cors'

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()

app.use(cors({ origin: 'http://localhost:3001' }))
app.use(express.json())

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, 'dist')))
}

const dataDir = join(__dirname, 'data')
if (!existsSync(dataDir)) mkdirSync(dataDir)

function read(file) {
  return JSON.parse(readFileSync(join(dataDir, file), 'utf8'))
}

function write(file, data) {
  writeFileSync(join(dataDir, file), JSON.stringify(data, null, 2))
}

app.get('/api/data', (req, res) => {
  res.json({ signals: read('signals.json'), logs: read('logs.json') })
})

app.put('/api/signals/:id', (req, res) => {
  const { id } = req.params
  const { status, note, sourceUrl } = req.body
  const signals = read('signals.json')
  const logs = read('logs.json')

  let found = false, previousStatus = null, scenarioId = null, signalType = null

  for (const [sId, scenario] of Object.entries(signals.scenarios)) {
    for (const type of ['leading', 'confirming']) {
      const arr = scenario.signals[type] || []
      const signal = arr.find(s => s.id === id)
      if (signal) {
        previousStatus = signal.status
        signal.status = status
        if (note) signal.notes = note
        if (sourceUrl !== undefined) signal.sourceUrl = sourceUrl
        signal.lastUpdated = new Date().toISOString()
        scenarioId = sId
        signalType = type
        found = true
        break
      }
    }
    if (found) break
  }

  if (!found) return res.status(404).json({ error: 'Signal not found' })

  logs.unshift({
    id: Date.now().toString(),
    signalId: id,
    scenarioId,
    type: signalType,
    timestamp: new Date().toISOString(),
    previousStatus,
    newStatus: status,
    note: note || '',
    sourceUrl: sourceUrl || ''
  })

  write('signals.json', signals)
  write('logs.json', logs)
  res.json({ success: true })
})

if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => res.sendFile(join(__dirname, 'dist', 'index.html')))
}

app.listen(3000, () => console.log('API: http://localhost:3000'))
