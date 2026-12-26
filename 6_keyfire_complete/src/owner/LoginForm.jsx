import { useState } from 'react'
import Field from '../Field.jsx'
import { getSupabase } from '../supabase.js'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setMessage('')
    setSending(true)
    // When it works, OwnerApp hears about it and takes this form away.
    const { error } = await getSupabase().auth.signInWithPassword({ email: email.trim(), password })
    if (!error) return
    setSending(false)
    if (error.code === 'invalid_credentials' || error.code === 'validation_failed') {
      setMessage('Email or password is wrong.')
    } else {
      console.error('The login did not work.', error)
      setMessage('Could not log in. Please try again in a moment.')
    }
  }

  return (
    <form noValidate onSubmit={submit}>
      <h1 className="title mt-6">Owner login</h1>
      <div className="mt-6">
        <Field label="Email" name="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" name="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button type="submit" disabled={sending} className="btn mt-6 w-full text-[18px] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white">
        {sending ? 'Logging in…' : 'Log in'}
      </button>
      {message && <p role="alert" className="mt-3 text-sm text-[#FF9A80]">{message}</p>}
    </form>
  )
}
