import React, { useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import '../styles/Auth.css'

export default function AuthGate({ children }) {
  const { configured, session, loading, signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!configured) return children
  if (loading) return <div className="authLoading">Loading Synetra…</div>
  if (session) return children

  async function submit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    const { error: signInError } = await signIn(email, password)
    if (signInError)
      setError('Unable to sign in. Check your email and password.')
    setSubmitting(false)
  }

  return (
    <main className="authPage">
      <section className="authCard">
        <div className="authBrand">
          <div className="brandMark">S</div>
          <strong>Synetra</strong>
        </div>
        <div className="authIcon">
          <LockKeyhole size={23} />
        </div>
        <span className="libraryEyebrow">FOUNDER ACCESS</span>
        <h1>Sign in to Synetra</h1>
        <p>Use your founder account to manage private educational resources.</p>
        <form onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error && (
            <div className="authError" role="alert">
              {error}
            </div>
          )}
          <button type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </section>
    </main>
  )
}
