import React, { useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import '../styles/Auth.css'

export default function AuthGate({ children }) {
  const {
    configured,
    session,
    loading,
    role,
    authorizationLoading,
    authorizationError,
    passwordRecovery,
    signIn,
    requestPasswordReset,
    updatePassword,
    finishPasswordRecovery,
    signOut,
  } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetSent, setResetSent] = useState(false)

  if (!configured) {
    if (!import.meta.env.PROD) return children
    return (
      <AuthCard
        eyebrow="CONFIGURATION REQUIRED"
        title="Synetra is unavailable"
        description="Authentication is not configured for this deployment. Contact the Synetra administrator."
      />
    )
  }
  if (loading) return <div className="authLoading">Loading Synetra…</div>

  async function requestReset(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    const { error: resetError } = await requestPasswordReset(email)
    if (resetError) {
      setError('Unable to send a reset link. Please try again shortly.')
    } else {
      setResetSent(true)
    }
    setSubmitting(false)
  }

  async function saveNewPassword(event) {
    event.preventDefault()
    setError('')

    if (newPassword !== confirmPassword) {
      setError('The passwords do not match.')
      return
    }

    setSubmitting(true)
    const { error: updateError } = await updatePassword(newPassword)
    if (updateError) {
      setError('Unable to update your password. Request a new reset link.')
    } else {
      finishPasswordRecovery()
    }
    setSubmitting(false)
  }

  if (passwordRecovery) {
    return (
      <AuthCard
        eyebrow="SECURE RECOVERY"
        title="Choose a new password"
        description="Enter a new password for your Synetra founder account."
      >
        <form onSubmit={saveNewPassword}>
          <label>
            New password
            <input
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
          </label>
          <label>
            Confirm new password
            <input
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
          </label>
          {error && (
            <div className="authError" role="alert">
              {error}
            </div>
          )}
          <button type="submit" disabled={submitting}>
            {submitting ? 'Updating password…' : 'Update Password'}
          </button>
        </form>
      </AuthCard>
    )
  }

  if (session && authorizationLoading) {
    return <div className="authLoading">Verifying organization access…</div>
  }

  if (session && (authorizationError || !role)) {
    return (
      <AuthCard
        eyebrow="ACCESS RESTRICTED"
        title="Organization access required"
        description={
          authorizationError ||
          'This account is not authorized to access the Synetra organization.'
        }
      >
        <button type="button" onClick={signOut}>
          Sign Out
        </button>
      </AuthCard>
    )
  }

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

  if (showForgotPassword) {
    return (
      <AuthCard
        eyebrow="ACCOUNT RECOVERY"
        title="Reset your password"
        description="Enter your founder email and Supabase will send you a secure reset link."
      >
        {resetSent ? (
          <div className="authSuccess" role="status">
            If an account exists for that email, a reset link is on its way.
            Check your inbox and spam folder.
          </div>
        ) : (
          <form onSubmit={requestReset}>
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
            {error && (
              <div className="authError" role="alert">
                {error}
              </div>
            )}
            <button type="submit" disabled={submitting}>
              {submitting ? 'Sending reset link…' : 'Send Reset Link'}
            </button>
          </form>
        )}
        <button
          className="authTextButton"
          type="button"
          onClick={() => {
            setShowForgotPassword(false)
            setResetSent(false)
            setError('')
          }}
        >
          Back to sign in
        </button>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      eyebrow="FOUNDER ACCESS"
      title="Sign in to Synetra"
      description="Use your founder account to manage private educational resources."
    >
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
      <button
        className="authTextButton"
        type="button"
        onClick={() => {
          setShowForgotPassword(true)
          setError('')
        }}
      >
        Forgot password?
      </button>
    </AuthCard>
  )
}

function AuthCard({ eyebrow, title, description, children }) {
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
        <span className="libraryEyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </section>
    </main>
  )
}
