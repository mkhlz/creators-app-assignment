import { useState } from 'react'
import Auth from './Auth'
import Onboarding from './Onboarding'
import Dashboard from './Dashboard'
import type { Profile } from './types'

type Stage = 'auth' | 'onboarding' | 'dashboard'

export default function App() {
  const [stage, setStage] = useState<Stage>(() =>
    sessionStorage.getItem('stage') === 'dashboard' ? 'dashboard' : 'auth',
  )
  const [profile, setProfile] = useState<Profile>({
    first: 'Aanya',
    last: 'Kapoor',
    username: 'aanya',
    photo: null,
  })

  const go = (s: Stage) => {
    sessionStorage.setItem('stage', s)
    setStage(s)
  }

  if (stage === 'auth') return <Auth onDone={() => go('onboarding')} />
  if (stage === 'onboarding')
    return <Onboarding profile={profile} setProfile={setProfile} onDone={() => go('dashboard')} />
  return <Dashboard profile={profile} onLogout={() => go('auth')} />
}
