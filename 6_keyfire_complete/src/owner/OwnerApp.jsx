import { useEffect, useState } from 'react'
import { getSupabase } from '../supabase.js'
import LoginForm from './LoginForm.jsx'
import Account from './Account.jsx'

export default function OwnerApp() {
  // undefined: not known yet. null: nobody is logged in.
  const [userId, setUserId] = useState(undefined)

  useEffect(() => {
    // Also reports the login that is still saved in this browser.
    const { data } = getSupabase().auth.onAuthStateChange((_event, session) => setUserId(session?.user.id ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  return (
    <main className="mx-auto min-h-dvh max-w-[440px] px-5 py-16 has-data-wide:max-w-[1200px] lg:px-10 lg:py-24">
      <p className="font-title text-[26px] leading-none font-extrabold tracking-[0.08em]">KEYFIRE</p>
      {userId === null && <LoginForm />}
      {userId && <Account key={userId} userId={userId} />}
    </main>
  )
}
