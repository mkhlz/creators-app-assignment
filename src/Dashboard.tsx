import { useEffect, useRef, useState } from 'react'
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Handshake,
  Home,
  MessageCircle,
  Mic,
  Phone,
  Radio,
  Send,
  Sparkles,
  TrendingUp,
  Video,
  Wallet,
  X,
  Zap,
  Calendar,
  Bell,
  Copy,
} from 'lucide-react'
import type { Profile } from './types'
import Availability from './Availability'

interface Req {
  id: number
  name: string
  handle: string
  note: string
  kind: 'Video' | 'Voice'
  mins: number
  price: number
  when: string
  respond: string
  urgent?: boolean
  message: string
  since: string
  extra?: string
}

interface Upcoming {
  id: number
  day: string
  date: number
  name: string
  kind: 'Video' | 'Voice'
  time: string
  mins: number
  price: number
  today?: boolean
}

const REQUESTS: Req[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    handle: '@priya.wellness',
    note: 'First-time booking',
    kind: 'Video',
    mins: 30,
    price: 1500,
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    respond: 'Respond in 22h',
    urgent: true,
    extra: '1 other request for this time · the first one you accept gets the slot',
    message: '“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”',
    since: 'Fan since Aug 2026',
  },
  {
    id: 2,
    name: 'Rohan Mehta',
    handle: '@rohan.lifts',
    note: 'Booked 2 calls before',
    kind: 'Voice',
    mins: 15,
    price: 800,
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    respond: 'Respond in 40h',
    message: '“Quick fitness Q&A, following up on our last reel.”',
    since: 'Fan since Jan 2026',
  },
]

const UPCOMING: Upcoming[] = [
  { id: 11, day: 'TODAY', date: 5, name: 'Kabir Singh', kind: 'Video', time: '4:00 – 4:30 PM', mins: 30, price: 1500, today: true },
  { id: 12, day: 'WED', date: 7, name: 'Ananya Rao', kind: 'Voice', time: '6:00 – 6:15 PM', mins: 15, price: 800 },
  { id: 13, day: 'SAT', date: 10, name: 'Meera Iyer', kind: 'Video', time: '12:00 – 12:30 PM', mins: 30, price: 1500 },
]

const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
const REASONS = ["I'm not available then", 'Not something I offer', 'Fully booked this week', 'Other']

function Avatar({ name, dark, small }: { name: string; dark?: boolean; small?: boolean }) {
  return (
    <span className={'av' + (dark ? ' dark' : '') + (small ? ' small' : '')}>{name[0]}</span>
  )
}

const NAV: [string, React.ReactNode][] = [
  ['Home', <Home size={14} />],
  ['Bookings', <CalendarDays size={14} />],
  ['Messages', <MessageCircle size={14} />],
  ['Analytics', <BarChart3 size={14} />],
]

export default function Dashboard({ profile, onLogout }: { profile: Profile; onLogout: () => void }) {
  const [page, setPage] = useState<'bookings' | 'availability'>('bookings')
  const [audience, setAudience] = useState<'Brands' | 'Fans'>('Fans')
  const [requests, setRequests] = useState<Req[]>(REQUESTS)
  const [upcoming, setUpcoming] = useState<Upcoming[]>(UPCOMING)
  const [details, setDetails] = useState<Req | null>(null)
  const [declining, setDeclining] = useState<Req | null>(null)
  const [toast, setToast] = useState<{ text: string; undo?: () => void } | null>(null)
  const [acted, setActed] = useState(false)
  const [confirmCancel, setConfirmCancel] = useState(false)
  const [menu, setMenu] = useState(false)
  const timer = useRef<number>(0)

  const flash = (text: string, undo?: () => void) => {
    window.clearTimeout(timer.current)
    setToast({ text, undo })
    timer.current = window.setTimeout(() => setToast(null), 6000)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setDeclining(null)
      setDetails(null)
      setConfirmCancel(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const accept = (r: Req) => {
    const before = { requests, upcoming }
    setRequests((x) => x.filter((q) => q.id !== r.id))
    setUpcoming((u) => [
      ...u,
      { id: r.id + 100, day: 'THU', date: 8, name: r.name, kind: r.kind, time: r.when.split(' · ')[1], mins: r.mins, price: r.price },
    ])
    setDetails(null)
    setActed(true)
    flash(`Call accepted · ${r.name} has been notified`, () => {
      setRequests(before.requests)
      setUpcoming(before.upcoming)
    })
  }

  const decline = (r: Req) => {
    const before = requests
    setRequests((x) => x.filter((q) => q.id !== r.id))
    setDeclining(null)
    setDetails(null)
    setActed(true)
    flash(`Request declined · ${r.name.split(' ')[0]} is refunded ${inr(r.price)}`, () => setRequests(before))
  }

  const cancelAll = () => {
    setUpcoming([])
    setConfirmCancel(false)
    flash('All upcoming calls cancelled · fans are refunded')
  }

  return (
    <div className="app">
      <aside className="side">
        <div className="brand">
          <span className="logo" /> Creators.app
        </div>
        <div className="eyebrow">YOUR WEBSITE</div>
        <button className="site-pill">
          <span className="av dark small">{(profile.first[0] + profile.last[0]).toUpperCase()}</span>
          <span className="grow">creators.app/{profile.username}</span>
          <ChevronRight size={13} />
        </button>

        <div className="eyebrow">OVERVIEW</div>
        {NAV.map(([n, icon]) => (
          <button
            key={n}
            className={'nav' + (n === 'Bookings' ? ' active' : '')}
            onClick={() => n === 'Bookings' && setPage('bookings')}
          >
            {icon} {n}
          </button>
        ))}
        <div className="eyebrow">MAIN</div>
        <button className="nav">
          <Handshake size={14} /> Brands &amp; Work <span className="badge">3</span>
        </button>
        <button className="nav">
          <Zap size={14} /> DM Automation
        </button>
        <button className="nav">
          <Calendar size={14} /> Scheduling Posts
        </button>
        <div className="eyebrow">MORE</div>
        <button className="nav">
          <Wallet size={14} /> Wallet &amp; Earnings
        </button>
        <button className="nav">
          <BookOpen size={14} /> Learn &amp; Earn
        </button>

        <div className="grow" />
        <div className="user-wrap">
          {menu && (
            <div className="user-menu">
              <button onClick={onLogout}>Log out</button>
            </div>
          )}
          <button className="user" onClick={() => setMenu(!menu)}>
            <Avatar name="Karina Dang" dark small />
            <span className="grow">
              <b>Karina Dang</b>
              <em>karinadang.design@gmail.com</em>
            </span>
            <ChevronDown size={13} />
          </button>
        </div>
      </aside>

      <main className="main">
        {page === 'availability' ? (
          <Availability onBack={() => setPage('bookings')} />
        ) : (
          <>
            <header className="page-head">
              <div>
                <h1>Bookings</h1>
                <p className="sub">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
              </div>
              <div className="head-actions">
                <button className="btn outline small-btn" onClick={() => setPage('availability')}>
                  <CalendarDays size={14} /> Manage availability &amp; Pricing
                </button>
                <button className="btn dark small-btn" onClick={() => flash('Brand call scheduling is coming soon')}>
                  <Handshake size={14} /> Schedule a brand call
                </button>
              </div>
            </header>

            <div className="seg">
              {(['Brands', 'Fans'] as const).map((a) => (
                <button key={a} className={a === audience ? 'on' : ''} onClick={() => setAudience(a)}>
                  {a}
                </button>
              ))}
            </div>

            <section className="stats">
              {[
                ['Total live streams', <Radio size={13} />],
                ['Total video calls', <Radio size={13} />],
                ['Total audio calls', <Radio size={13} />],
                ['Total bookings', <Radio size={13} />],
              ].map(([l, i], k) => (
                <div className="stat" key={k}>
                  <div className="stat-top">
                    <span className="lab">
                      <span className="ico">{i}</span> {l}
                    </span>
                    <b>1,000</b>
                  </div>
                  <div className="up">
                    <TrendingUp size={13} /> +12 <span>from last week</span>
                  </div>
                </div>
              ))}
            </section>

            <hr className="rule" />

            {audience === 'Brands' ? (
              <div className="empty">
                <Handshake size={22} />
                <p>No brand requests right now.</p>
                <span>Brand calls you accept will show up here.</span>
              </div>
            ) : (
              <div className="cols">
                <div className="col-main">
                  <div className="past">
                    <button className="link">
                      Past calls <ChevronRight size={13} />
                    </button>
                  </div>

                  {requests.length > 0 && (
                    <div className="sec-head">
                      <span>
                        NEEDS YOUR RESPONSE <em className="count">{requests.length}</em>
                      </span>
                      <small>Unanswered requests expire after 48h, or 2h before the call</small>
                    </div>
                  )}
                  {requests.map((r) => (
                    <article className="card req" key={r.id}>
                      <div className="req-top">
                        <Avatar name={r.name} small />
                        <div className="grow">
                          <div className="who">
                            <b>{r.name}</b>
                            <span className="meta">
                              {r.kind === 'Video' ? <Video size={12} /> : <Phone size={12} />} {r.kind} · {r.mins} min
                            </span>
                          </div>
                          <div className="handle">
                            {r.handle} · {r.note}
                          </div>
                        </div>
                        <div className="price">
                          <b>{inr(r.price)}</b>
                          <span className={'tag' + (r.urgent ? ' hot' : '')}>
                            <Clock size={11} /> {r.respond}
                          </span>
                        </div>
                      </div>
                      <div className="when">
                        <CalendarDays size={13} /> {r.when}
                      </div>
                      {r.extra && (
                        <div className="note">
                          <Clock size={11} /> {r.extra}
                        </div>
                      )}
                      <div className="req-foot">
                        <button className="link" onClick={() => setDetails(r)}>
                          View details <ChevronRight size={13} />
                        </button>
                        <div className="btns">
                          <button className="btn outline xs" onClick={() => setDeclining(r)}>
                            Decline
                          </button>
                          <button className="btn dark xs" onClick={() => accept(r)}>
                            Accept
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                  {requests.length === 0 && (
                    <div className="card caught-up">
                      <Check size={16} /> You're all caught up — no requests need a response.
                    </div>
                  )}

                  <div className="sec-head">
                    <span>
                      UPCOMING <em className="count">{upcoming.length}</em>
                    </span>
                  </div>
                  <div className="card list">
                    {upcoming.length === 0 && <p className="muted pad">No upcoming calls.</p>}
                    {upcoming.map((u) => (
                      <div className="up-row" key={u.id}>
                        <div className={'date' + (u.today ? ' today' : '')}>
                          <small>{u.day}</small>
                          <b>{u.date}</b>
                        </div>
                        <div className="grow">
                          <div className="who">
                            <Avatar name={u.name} small /> <b>{u.name}</b>
                          </div>
                          <div className="handle">
                            {u.kind === 'Video' ? <Video size={12} /> : <Phone size={12} />} {u.time} · {u.kind} · {u.mins} min · {inr(u.price)}
                          </div>
                        </div>
                        {u.today ? (
                          <span className="starts">
                            <Clock size={12} /> Starts in 2h 15m
                          </span>
                        ) : (
                          <button className="btn outline xs" onClick={() => flash(`Call with ${u.name}: ${u.time}`)}>
                            Details
                          </button>
                        )}
                        <span className="dots">···</span>
                      </div>
                    ))}
                  </div>
                  {upcoming.length > 0 && (
                    <div className="cancel-all">
                      <button className="btn red" onClick={() => setConfirmCancel(true)}>
                        Cancel all upcoming calls
                      </button>
                    </div>
                  )}
                </div>

                <div className="col-side">
                  {acted && (
                    <>
                      <div className="mini-row">
                        <div className="card mini">
                          <span className="ml">
                            <Bell size={12} /> Needs your response
                          </span>
                          <b>{String(requests.length).padStart(2, '0')}</b>
                          <small>
                            {requests.length} from fans · 0 from brands
                          </small>
                        </div>
                        <div className="card mini">
                          <span className="ml">
                            <CalendarDays size={12} /> Upcoming this week
                          </span>
                          <b>{String(upcoming.length).padStart(2, '0')}</b>
                          <small>Next: Today, 4:00 PM</small>
                        </div>
                      </div>
                      <div className="card earned">
                        <span className="ml">
                          <Wallet size={12} /> Earned from calls · Oct
                        </span>
                        <b>₹24,300</b>
                        <small>+18% vs September</small>
                      </div>
                    </>
                  )}
                  <div className="next">
                    <div className="next-top">
                      <span className="pill-d">Next call</span>
                      <span>in 2h 15m</span>
                    </div>
                    <div className="next-who">
                      <span className="av dark-d">K</span>
                      <div>
                        <b>Kabir Singh</b>
                        <em>Today · 4:00 PM · Video · 30 min</em>
                      </div>
                    </div>
                    <button className="opens" disabled>
                      Opens at 3:50 PM
                    </button>
                    <small>You can join 10 minutes before the call.</small>
                  </div>
                  <div className="card agent">
                    <Sparkles size={14} />
                    <span className="grow">
                      Your AI agent spoke with 2 brands — Zomato and Lenskart
                    </span>
                    <button className="link">
                      View all <ChevronRight size={12} />
                    </button>
                  </div>
                  <div className="card link-card">
                    <b>Your booking link</b>
                    <p>One link for everyone — fans, brands, media kit. Fans and brands book from the same hours and set-up as they are booking.</p>
                    <div className="copy">
                      <span>creators.link/{profile.username}</span>
                      <button
                        className="btn outline xs"
                        onClick={() => {
                          navigator.clipboard?.writeText(`creators.link/${profile.username}`)
                          flash('Booking link copied')
                        }}
                      >
                        <Copy size={11} /> Copy
                      </button>
                    </div>
                    <button className="link small">
                      <Send size={11} /> Preview booking page
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {details && (
        <div className="scrim" onClick={() => setDetails(null)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Request details">
            <button className="x" onClick={() => setDetails(null)} aria-label="Close">
              <X size={15} />
            </button>
            <div className="d-head">
              <Avatar name={details.name} />
              <div>
                <b>{details.name}</b>
                <em>
                  {details.handle} · {details.since}
                </em>
                <div className="tags">
                  <span className="tag">{details.note}</span>
                  <span className={'tag' + (details.urgent ? ' hot' : '')}>{details.respond}</span>
                </div>
              </div>
            </div>
            <dl>
              <div>
                <dt>
                  {details.kind === 'Video' ? <Video size={13} /> : <Mic size={13} />} Call
                </dt>
                <dd>
                  {details.kind} call · {details.mins} min
                </dd>
              </div>
              <div>
                <dt>
                  <CalendarDays size={13} /> When
                </dt>
                <dd>{details.when} IST</dd>
                {details.extra && <small>{details.extra.split(' · ')[0]}</small>}
              </div>
              <div>
                <dt>
                  <Wallet size={13} /> Payment
                </dt>
                <dd>{inr(details.price)} paid</dd>
                <small>Held safely until you accept. Refunded to {details.name.split(' ')[0]} automatically if you decline.</small>
              </div>
            </dl>
            <div className="msg">
              <small>Message from {details.name.split(' ')[0]}</small>
              <p>{details.message}</p>
            </div>
            <div className="d-foot">
              <button className="btn outline-red xs" onClick={() => setDeclining(details)}>
                Decline
              </button>
              <button className="btn dark xs" onClick={() => accept(details)}>
                Accept
              </button>
            </div>
          </aside>
        </div>
      )}

      {declining && <DeclineModal r={declining} onCancel={() => setDeclining(null)} onConfirm={() => decline(declining)} />}

      {confirmCancel && (
        <div className="scrim center-scrim" onClick={() => setConfirmCancel(false)}>
          <div className="modal small-modal" onClick={(e) => e.stopPropagation()} role="dialog">
            <h3>Cancel all upcoming calls?</h3>
            <p className="sub">{upcoming.length} calls will be cancelled and every fan is refunded automatically. This can't be undone.</p>
            <div className="m-foot">
              <button className="btn outline xs" onClick={() => setConfirmCancel(false)}>
                Keep calls
              </button>
              <button className="btn red xs" onClick={cancelAll}>
                Cancel all calls
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          <Check size={13} /> {toast.text}
          {toast.undo && (
            <button
              onClick={() => {
                toast.undo?.()
                setToast(null)
              }}
            >
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function DeclineModal({ r, onCancel, onConfirm }: { r: Req; onCancel: () => void; onConfirm: () => void }) {
  const [reason, setReason] = useState(REASONS[0])
  const [msg, setMsg] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const first = r.name.split(' ')[0]
  return (
    <div className="scrim center-scrim" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Decline request">
        <button className="x" onClick={onCancel} aria-label="Close">
          <X size={15} />
        </button>
        <h3>Decline {first}'s request?</h3>
        <p className="tiny muted">
          {r.when.replace(' · ', ' · ')} · {r.kind} · {r.mins} min · {inr(r.price)}
        </p>
        <div className="fl">Reason</div>
        <div className="chips">
          {REASONS.map((x) => (
            <button key={x} className={'chip-b' + (x === reason ? ' on' : '')} onClick={() => setReason(x)}>
              {x}
            </button>
          ))}
        </div>
        <div className="fl">
          Message for {first} <em>(optional)</em>
        </div>
        <p className="tiny muted">{first} will see this. A short note on why helps.</p>
        <textarea
          className="area"
          maxLength={300}
          placeholder={`e.g. "So sorry ${first}, I'm travelling that day — would love to chat another time"`}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />
        <div className="count-r">{msg.length} / 300</div>
        <label className="check">
          <input type="checkbox" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} />
          <span>
            <b>Send my booking link so {first} can pick another time</b>
            <small>They'll see your open times for the next 30 days.</small>
          </span>
        </label>
        <div className="refund">
          <Wallet size={12} /> {first} gets {inr(r.price)} back automatically. The slot opens up for others.
        </div>
        <div className="m-foot">
          <button className="btn outline xs" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn red xs" onClick={onConfirm}>
            Decline request
          </button>
        </div>
      </div>
    </div>
  )
}
