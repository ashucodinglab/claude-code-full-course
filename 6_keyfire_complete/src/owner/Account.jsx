import { useEffect, useState } from 'react'
import { getSupabase } from '../supabase.js'
import Orders from './Orders.jsx'

/** What somebody sees after the login. The database says whether they are an owner. */
export default function Account({ userId }) {
  const [state, setState] = useState('checking') // checking, owner, stranger, failed
  const [logoutFailed, setLogoutFailed] = useState(false)

  useEffect(() => {
    // The database only shows a user their own row in owners.
    getSupabase()
      .from('owners')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) console.error('The account could not be checked.', error)
        setState(error ? 'failed' : data ? 'owner' : 'stranger')
      })
  }, [userId])

  async function logOut() {
    setLogoutFailed(false)
    const { error } = await getSupabase().auth.signOut({ scope: 'local' })
    if (error) setLogoutFailed(true)
  }

  if (state === 'checking') return <p className="mt-6 text-white/80">One moment…</p>

  const logOutButton = (
    <button type="button" className="btn" onClick={logOut}>
      Log out
    </button>
  )
  const logoutMessage = logoutFailed && <p role="alert" className="mt-3 text-sm text-[#FF9A80]">Could not log out. Please try again.</p>

  if (state === 'owner') {
    return (
      // data-wide tells OwnerApp to give the list more room.
      <div data-wide>
        <div className="mt-6 flex items-end justify-between gap-4">
          <h1 className="title">Orders</h1>
          {logOutButton}
        </div>
        {logoutMessage}
        <Orders />
      </div>
    )
  }

  return (
    <>
      {state === 'stranger' && <p className="mt-6 text-[18px]">This account is not an owner.</p>}
      {state === 'failed' && <p role="alert" className="mt-6 text-[18px]">Could not check this account. Please reload the page.</p>}
      <div className="mt-6">{logOutButton}</div>
      {logoutMessage}
    </>
  )
}
