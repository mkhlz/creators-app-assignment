import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Eye, EyeOff, Mail, Smartphone } from 'lucide-react'

type Step = 'start' | 'phone' | 'login' | 'signup' | 'otp' | 'recovery1' | 'recovery2'

const EXISTING = ['aanya@example.com']
const EXISTING_PASSWORD = 'Creators@123'
const DEMO_OTP = '482916'
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
const strongPassword = (v: string) =>
  v.length >= 8 && /[a-zA-Z]/.test(v) && /\d/.test(v) && /[^a-zA-Z0-9]/.test(v)

function Google() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z" />
      <path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 0 1 0-9.2l-7.9-6.2a24 24 0 0 0 0 21.6l7.9-6.2z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.9 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z" />
    </svg>
  )
}

function Apple() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.400 1.200 9.800.8 1.200 1.800 2.500 3 2.400 1.200 0 1.700-.8 3.100-.8s1.800.8 3.100.8 2.100-1.200 2.900-2.400c.9-1.400 1.300-2.700 1.300-2.800-.1 0-2.300-.9-2.300-4zM14 5.500c.7-.8 1.100-1.900 1-3-1 0-2.100.7-2.800 1.500-.6.700-1.100 1.800-1 2.900 1.100.1 2.100-.6 2.800-1.400z" />
    </svg>
  )
}

export default function Auth({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState<Step>('start')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
  const [secs, setSecs] = useState(30)
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (step !== 'otp') return
    setSecs(30)
    const t = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [step])

  const to = (s: Step) => {
    setError('')
    setPassword('')
    setShow(false)
    setStep(s)
  }

  const submitEmail = () => {
    if (!emailOk(email.trim())) return setError('Enter a valid email address.')
    to(EXISTING.includes(email.trim().toLowerCase()) ? 'login' : 'signup')
  }

  const submitPhone = () => {
    if (phone.replace(/\D/g, '').length < 10) return setError('Enter a valid mobile number.')
    setOtp(['', '', '', '', '', ''])
    to('otp')
  }

  const verify = () => {
    if (otp.join('') === DEMO_OTP) return onDone()
    setError('Incorrect code. Check the code and try again.')
  }

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1)
    setError('')
    setOtp((o) => o.map((x, j) => (j === i ? d : x)))
    if (d && i < 5) otpRefs.current[i + 1]?.focus()
  }

  const pasteOtp = (e: React.ClipboardEvent) => {
    const t = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!t) return
    e.preventDefault()
    setOtp(Array.from({ length: 6 }, (_, i) => t[i] ?? ''))
    otpRefs.current[Math.min(t.length, 5)]?.focus()
  }

  const login = () => {
    if (password === EXISTING_PASSWORD) return onDone()
    setError('Incorrect password. Try again or reset it.')
  }

  const signup = () => {
    if (!strongPassword(password))
      return setError('Password is too weak. Use 8+ characters with letters, numbers & symbols.')
    onDone()
  }

  const back = () => {
    if (step === 'otp') return to('phone')
    if (step === 'recovery1') return to('login')
    if (step === 'recovery2') return to('recovery1')
    to('start')
  }

  const emailChip = (
    <div className="chip">
      <span>{email}</span>
      <button className="link strong" onClick={() => to('start')}>
        Edit
      </button>
    </div>
  )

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
          <p>Supporting copy placeholder that will be replaced with the final marketing message.</p>
        </div>
        <div className="l-block" />
      </div>

      <div className="overlay">
        <div className="auth-card" role="dialog" aria-label="Sign in or sign up">
          {step === 'start' && (
            <>
              <div className="avatar-ph" />
              <h2 className="center">Welcome to Creators.app</h2>
              <p className="sub center">Please sign in or sign up below.</p>
              <div className="label-row">
                <label htmlFor="email">Email</label>
                <button className="link" onClick={() => to('phone')}>
                  <Smartphone size={13} /> Use Mobile Number
                </button>
              </div>
              <input
                id="email"
                className={'input' + (error ? ' err' : '')}
                placeholder="aanya@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                }}
                onKeyDown={(e) => e.key === 'Enter' && submitEmail()}
                autoFocus
              />
              {error && <p className="error">{error}</p>}
              <button className="btn dark" onClick={submitEmail}>
                Continue with Email
              </button>
              <hr />
              <button className="btn ghost" onClick={onDone}>
                <Google /> Sign in with Google
              </button>
              <button className="btn ghost" onClick={onDone}>
                <Apple /> Sign in with Apple
              </button>
            </>
          )}

          {step === 'phone' && (
            <>
              <div className="avatar-ph" />
              <h2 className="center">Welcome to Creators.app</h2>
              <p className="sub center">Please sign in or sign up below.</p>
              <div className="label-row">
                <label htmlFor="phone">Mobile number</label>
                <button className="link" onClick={() => to('start')}>
                  <Mail size={13} /> Use Email
                </button>
              </div>
              <input
                id="phone"
                className={'input' + (error ? ' err' : '')}
                placeholder="+91 98765 43210"
                inputMode="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value)
                  setError('')
                }}
                onKeyDown={(e) => e.key === 'Enter' && submitPhone()}
                autoFocus
              />
              {error && <p className="error">{error}</p>}
              <button className="btn dark" onClick={submitPhone}>
                Send Code
              </button>
            </>
          )}

          {step === 'otp' && (
            <>
              <button className="back" onClick={back} aria-label="Back">
                <ArrowLeft size={15} />
              </button>
              <h3>Enter verification code</h3>
              <p className="sub">We sent a 6-digit code to {phone || '+91 98765 43210'}.</p>
              <div className="otp" onPaste={pasteOtp}>
                {otp.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      otpRefs.current[i] = el
                    }}
                    className={'otp-box' + (error ? ' err' : '')}
                    value={d}
                    inputMode="numeric"
                    autoFocus={i === 0}
                    onFocus={(e) => e.target.select()}
                    aria-label={`Digit ${i + 1}`}
                    onChange={(e) => setDigit(i, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus()
                      if (e.key === 'Enter') verify()
                    }}
                  />
                ))}
              </div>
              {error && <p className="error center">{error}</p>}
              <p className="tiny center">
                Didn't get a code?{' '}
                {secs > 0 ? (
                  <>Resend in 00:{String(secs).padStart(2, '0')}</>
                ) : (
                  <button className="link strong" onClick={() => setSecs(30)}>
                    Resend code
                  </button>
                )}
              </p>
              <p className="tiny center muted">Demo code: {DEMO_OTP}</p>
              <button className="btn dark" onClick={verify}>
                Verify
              </button>
            </>
          )}

          {step === 'login' && (
            <>
              <button className="back" onClick={back} aria-label="Back">
                <ArrowLeft size={15} />
              </button>
              {emailChip}
              <h3>Welcome back</h3>
              <p className="sub">Enter your password to log in.</p>
              <div className="pw">
                <input
                  className={'input' + (error ? ' err' : '')}
                  type={show ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError('')
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && login()}
                  autoFocus
                />
                <button className="eye" onClick={() => setShow(!show)} aria-label="Toggle password">
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {error && <p className="error">{error}</p>}
              <button className="link small" onClick={() => to('recovery1')}>
                Forgot password?
              </button>
              <button className="btn dark" onClick={login}>
                Log In
              </button>
              <p className="tiny muted center">Demo password: {EXISTING_PASSWORD}</p>
            </>
          )}

          {step === 'signup' && (
            <>
              <button className="back" onClick={back} aria-label="Back">
                <ArrowLeft size={15} />
              </button>
              {emailChip}
              <h3>Create a password</h3>
              <p className="sub">You're creating a new Creators.app account.</p>
              <div className="pw">
                <input
                  className={'input' + (error ? ' err' : '')}
                  type={show ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError('')
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && signup()}
                  autoFocus
                />
                <button className="eye" onClick={() => setShow(!show)} aria-label="Toggle password">
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {error ? (
                <p className="error">{error}</p>
              ) : (
                <p className="tiny muted">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
              )}
              <button className="btn dark" onClick={signup}>
                Create Account
              </button>
            </>
          )}

          {step === 'recovery1' && (
            <>
              <button className="back" onClick={back} aria-label="Back">
                <ArrowLeft size={15} />
              </button>
              {emailChip}
              <h3>Reset your password</h3>
              <p className="sub">We'll email you a link to set a new password.</p>
              <button className="btn dark" onClick={() => to('recovery2')}>
                Send reset link
              </button>
            </>
          )}

          {step === 'recovery2' && (
            <>
              <button className="back" onClick={back} aria-label="Back">
                <ArrowLeft size={15} />
              </button>
              {emailChip}
              <h3>Check your inbox</h3>
              <p className="sub">We've sent a password reset link to {email}.</p>
              <button className="btn dark" onClick={() => to('login')}>
                Back to Log In
              </button>
              <p className="tiny">
                Didn't get it?{' '}
                <button className="link strong" onClick={() => to('recovery1')}>
                  Resend link
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
