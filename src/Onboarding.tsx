import { useRef, useState } from 'react'
import { Gift, Link2, ShoppingBag } from 'lucide-react'
import type { Profile } from './types'

const TAKEN = ['priya', 'rohan', 'admin', 'creators']
const COLORS = [
  { id: 'purple', name: 'Purple', hex: '#5b2ff5' },
  { id: 'charcoal', name: 'Charcoal', hex: '#17171c' },
  { id: 'orange', name: 'Orange', hex: '#f5551b' },
  { id: 'red', name: 'Red', hex: '#ef3340' },
]
const FONTS = [
  { id: 'Outfit', name: 'Outfit' },
  { id: 'Figtree', name: 'Figtree' },
  { id: 'DM Sans', name: 'DM Sans' },
  { id: 'Urbanist', name: 'Urbanist' },
]

interface Props {
  profile: Profile
  setProfile: (p: Profile) => void
  onDone: () => void
}

export default function Onboarding({ profile, setProfile, onDone }: Props) {
  const [stage, setStage] = useState<'profile' | 'website'>('profile')
  const [touched, setTouched] = useState(false)
  const file = useRef<HTMLInputElement>(null)

  const handle = profile.username.trim().toLowerCase()
  const taken = TAKEN.includes(handle)
  const handleBad = handle.length > 0 && !/^[a-z0-9_.]{3,24}$/.test(handle)
  const ready = profile.first.trim() && profile.last.trim() && handle && !taken && !handleBad

  const upload = (f?: File) => {
    if (!f) return
    const r = new FileReader()
    r.onload = () => setProfile({ ...profile, photo: String(r.result) })
    r.readAsDataURL(f)
  }

  if (stage === 'website') return <Website profile={profile} onDone={onDone} />

  return (
    <div className="landing">
      <div className="landing-blur" aria-hidden>
        <div className="l-nav">
          <div className="l-logo" />
          <div className="l-links">
            <i /> <i /> <i /> <i />
          </div>
          <div className="l-cta">Join as a Creator</div>
        </div>
        <div className="l-hero">
          <small>PLACEHOLDER EYEBROW TEXT</small>
          <h1>Lo-Fi Dummy Headline Goes Here</h1>
        </div>
        <div className="l-block" />
      </div>
      <div className="overlay">
        <div className="auth-card profile-card" role="dialog" aria-label="Complete your profile">
          <h2 className="center big">Complete your profile</h2>
          <p className="sub center">This is how fans will see you.</p>
          <div className="photo">
            {profile.photo ? <img src={profile.photo} alt="Profile" /> : <div className="photo-ph">{profile.first[0]}</div>}
          </div>
          <button className="link center-link" onClick={() => file.current?.click()}>
            {profile.photo ? 'Replace Photo' : 'Upload Photo'}
          </button>
          <input ref={file} type="file" accept="image/*" hidden onChange={(e) => upload(e.target.files?.[0])} />

          <div className="two">
            <div>
              <label className="fl">First Name</label>
              <input className="input" value={profile.first} onChange={(e) => setProfile({ ...profile, first: e.target.value })} />
            </div>
            <div>
              <label className="fl">Last Name</label>
              <input className="input" value={profile.last} onChange={(e) => setProfile({ ...profile, last: e.target.value })} />
            </div>
          </div>
          <label className="fl">Username</label>
          <input
            className={'input' + ((taken || handleBad) && touched ? ' err' : '')}
            value={profile.username}
            onChange={(e) => {
              setTouched(true)
              setProfile({ ...profile, username: e.target.value.replace(/\s/g, '') })
            }}
          />
          {taken ? (
            <p className="error center">That username is taken. Try another.</p>
          ) : handleBad ? (
            <p className="error center">Use 3–24 letters, numbers, dots or underscores.</p>
          ) : (
            <p className="tiny center muted">creators.app/{handle}</p>
          )}
          <button className="btn purple" disabled={!ready} onClick={() => setStage('website')}>
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

function Website({ profile, onDone }: { profile: Profile; onDone: () => void }) {
  const [color, setColor] = useState(COLORS[0])
  const [font, setFont] = useState(FONTS[0])
  const name = `${profile.first} ${profile.last}`
  return (
    <div className="website-page" style={{ ['--accent' as string]: color.hex }}>
      <h1 className="w-title">Here's your website</h1>
      <p className="w-sub">Preview and customize the look — you can always change this later.</p>
      <div className="w-grid">
        <div className="browser">
          <div className="browser-bar">
            <i /> <i /> <i />
            <span>creators.app/{profile.username}</span>
          </div>
          <div className="site" style={{ fontFamily: `'${font.id}', sans-serif` }}>
            <div className="site-nav">
              <span className="on">Home</span>
              <span>Exclusive</span>
              <span className="grow" />
              <span>Log in</span>
              <span className="pill">Join</span>
            </div>
            <div className="site-cols">
              <div className="site-profile">
                <div className="site-cover">{profile.photo && <img src={profile.photo} alt="" />}</div>
                <div className="site-name">{name}</div>
                <p>Yoga teacher &amp; wellness coach. Helping you build mindful morning routines.</p>
                <span className="pill small">Send Enquiry</span>
              </div>
              <div className="site-feed">
                <div className="post-grid">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
                <p className="tiny">Morning mobility flow — what's in my studio this week.</p>
                <div className="post-grid short">
                  <div />
                  <div />
                  <div />
                </div>
              </div>
              <div className="site-side">
                <div className="promo">
                  <b>Live Q&amp;A: Building a Slow Morning Routine</b>
                  <span className="pill small light">Get Access</span>
                </div>
                <div className="sub-card">
                  <b>Community</b>
                  <span>₹199 / mo</span>
                  <span className="pill small">Subscribe</span>
                </div>
                <div className="sub-card">
                  <b>Inner Circle</b>
                  <span>₹599 / mo</span>
                  <span className="pill small">Subscribe</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-side">
          <div className="panel">
            <h4>Make it yours</h4>
            <p className="tiny muted">Pick a look for your site. You can change this anytime.</p>
            <div className="fl">Color</div>
            <div className="swatches">
              {COLORS.map((c) => (
                <button key={c.id} className={'sw' + (c.id === color.id ? ' sel' : '')} onClick={() => setColor(c)} aria-label={c.name}>
                  <span style={{ background: c.hex }} />
                  <em>{c.name}</em>
                </button>
              ))}
            </div>
            <div className="fl">Font</div>
            {FONTS.map((f) => (
              <button key={f.id} className={'font-row' + (f.id === font.id ? ' sel' : '')} style={{ fontFamily: `'${f.id}', sans-serif` }} onClick={() => setFont(f)}>
                <span className="aa">Aa</span> {f.name}
              </button>
            ))}
          </div>
          <div className="panel perks">
            <p>
              <Gift size={13} /> Post exclusive content for your subscribers
            </p>
            <p>
              <ShoppingBag size={13} /> Sell memberships &amp; one-off unlocks
            </p>
            <p>
              <Link2 size={13} /> Replace every other bio link with this one
            </p>
          </div>
        </div>
      </div>
      <div className="w-actions">
        <button className="btn purple inline" onClick={onDone}>
          Complete Building the Website
        </button>
        <button className="btn outline inline" onClick={onDone}>
          Skip to Dashboard
        </button>
      </div>
    </div>
  )
}
