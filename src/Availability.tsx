import { useState } from 'react'
import { ArrowLeft, Check, Plus, X } from 'lucide-react'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

interface Day {
  on: boolean
  from: string
  to: string
}

const INITIAL: Day[] = DAYS.map((_, i) => ({ on: i < 5, from: '10:00', to: '18:00' }))

export default function Availability({ onBack }: { onBack: () => void }) {
  const [saved, setSaved] = useState<{ days: Day[]; off: string[]; prices: number[] }>({
    days: INITIAL,
    off: [],
    prices: [1500, 800],
  })
  const [days, setDays] = useState(saved.days)
  const [off, setOff] = useState(saved.off)
  const [prices, setPrices] = useState(saved.prices)
  const [modal, setModal] = useState<'off' | 'unsaved' | null>(null)
  const [date, setDate] = useState('')
  const [toast, setToast] = useState(false)

  const dirty = JSON.stringify({ days, off, prices }) !== JSON.stringify(saved)

  const save = () => {
    setSaved({ days, off, prices })
    setToast(true)
    window.setTimeout(() => setToast(false), 3000)
  }

  const leave = () => (dirty ? setModal('unsaved') : onBack())

  return (
    <div className="avail">
      <button className="link back-link" onClick={leave}>
        <ArrowLeft size={14} /> Back to Bookings
      </button>
      <header className="page-head">
        <div>
          <h1>Availability &amp; Pricing</h1>
          <p className="sub">Set the hours fans and brands can book you, and what each call costs.</p>
        </div>
        <button className="btn dark small-btn" disabled={!dirty} onClick={save}>
          Save changes
        </button>
      </header>

      <section className="card pad-card">
        <h4>Weekly hours</h4>
        {days.map((d, i) => (
          <div className="day-row" key={DAYS[i]}>
            <label className="switch">
              <input
                type="checkbox"
                checked={d.on}
                onChange={(e) => setDays(days.map((x, j) => (j === i ? { ...x, on: e.target.checked } : x)))}
              />
              <i />
            </label>
            <span className="dn">{DAYS[i]}</span>
            {d.on ? (
              <>
                <input
                  type="time"
                  className="input time"
                  value={d.from}
                  onChange={(e) => setDays(days.map((x, j) => (j === i ? { ...x, from: e.target.value } : x)))}
                />
                <span>to</span>
                <input
                  type="time"
                  className="input time"
                  value={d.to}
                  onChange={(e) => setDays(days.map((x, j) => (j === i ? { ...x, to: e.target.value } : x)))}
                />
              </>
            ) : (
              <span className="muted">Unavailable</span>
            )}
          </div>
        ))}
      </section>

      <section className="card pad-card">
        <div className="between">
          <h4>Unavailable days</h4>
          <button className="btn outline xs" onClick={() => setModal('off')}>
            <Plus size={12} /> Add unavailable days
          </button>
        </div>
        {off.length === 0 && <p className="muted">No days blocked. Add holidays or travel dates.</p>}
        <div className="chips">
          {off.map((o) => (
            <span className="chip-b on" key={o}>
              {o}
              <button aria-label={`Remove ${o}`} onClick={() => setOff(off.filter((x) => x !== o))}>
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
      </section>

      <section className="card pad-card">
        <h4>Pricing</h4>
        {['Video call · 30 min', 'Voice call · 15 min'].map((l, i) => (
          <div className="day-row" key={l}>
            <span className="dn wide">{l}</span>
            <span>₹</span>
            <input
              className="input time"
              type="number"
              min={0}
              value={prices[i]}
              onChange={(e) => setPrices(prices.map((p, j) => (j === i ? Number(e.target.value) : p)))}
            />
          </div>
        ))}
      </section>

      {modal === 'off' && (
        <div className="scrim center-scrim" onClick={() => setModal(null)}>
          <div className="modal small-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Add unavailable days">
            <button className="x" onClick={() => setModal(null)} aria-label="Close">
              <X size={15} />
            </button>
            <h3>Add unavailable days</h3>
            <p className="sub">Pick a date you can't take calls. Existing bookings are not affected.</p>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <div className="m-foot">
              <button className="btn outline xs" onClick={() => setModal(null)}>
                Cancel
              </button>
              <button
                className="btn dark xs"
                disabled={!date}
                onClick={() => {
                  const label = new Date(date + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                  if (!off.includes(label)) setOff([...off, label])
                  setDate('')
                  setModal(null)
                }}
              >
                Add day
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === 'unsaved' && (
        <div className="scrim center-scrim">
          <div className="modal small-modal" role="dialog" aria-label="Unsaved changes">
            <h3>You have unsaved changes</h3>
            <p className="sub">If you leave now, your availability and pricing edits will be lost.</p>
            <div className="m-foot">
              <button className="btn outline xs" onClick={onBack}>
                Discard
              </button>
              <button
                className="btn dark xs"
                onClick={() => {
                  save()
                  setModal(null)
                  onBack()
                }}
              >
                Save &amp; leave
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          <Check size={13} /> Changes saved
        </div>
      )}
    </div>
  )
}
