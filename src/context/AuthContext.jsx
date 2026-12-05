import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  isSupabaseConfigured,
  supabase,
  synetraOrganizationId,
} from '../lib/supabaseClient'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [role, setRole] = useState(null)
  const [authorizationLoading, setAuthorizationLoading] = useState(false)
  const [authorizationError, setAuthorizationError] = useState('')
  const [passwordRecovery, setPasswordRecovery] = useState(() => {
    const hashType = new URLSearchParams(window.location.hash.slice(1)).get(
      'type',
    )
    const queryType = new URLSearchParams(window.location.search).get('type')
    return hashType === 'recovery' || queryType === 'recovery'
  })

  useEffect(() => {
    if (!supabase) return undefined
    supabase.auth.getSession().then(({ data }) => {
      setAuthorizationLoading(Boolean(data.session))
      setSession(data.session)
      setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setAuthorizationLoading(Boolean(nextSession))
      setSession(nextSession)
      setLoading(false)
      if (event === 'PASSWORD_RECOVERY') setPasswordRecovery(true)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    let active = true
    const userId = session?.user?.id

    if (!supabase || !userId) {
      setRole(null)
      setAuthorizationLoading(false)
      setAuthorizationError('')
      return () => {
        active = false
      }
    }

    setAuthorizationLoading(true)
    setAuthorizationError('')
    supabase
      .from('organization_memberships')
      .select('role')
      .eq('organization_id', synetraOrganizationId)
      .eq('user_id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          setRole(null)
          setAuthorizationError(
            'Synetra could not verify your organization access.',
          )
        } else {
          setRole(data?.role ?? null)
          if (!data) {
            setAuthorizationError(
              'This account is not assigned to the Synetra organization.',
            )
          }
        }
        setAuthorizationLoading(false)
      })

    return () => {
      active = false
    }
  }, [session])

  const value = useMemo(
    () => ({
      configured: isSupabaseConfigured,
      session,
      user: session?.user ?? null,
      loading,
      role,
      authorizationLoading,
      authorizationError,
      passwordRecovery,
      signIn: (email, password) =>
        supabase.auth.signInWithPassword({ email, password }),
      requestPasswordReset: (email) =>
        supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/`,
        }),
      updatePassword: (password) => supabase.auth.updateUser({ password }),
      finishPasswordRecovery: () => setPasswordRecovery(false),
      signOut: () => supabase.auth.signOut(),
    }),
    [
      authorizationError,
      authorizationLoading,
      loading,
      passwordRecovery,
      role,
      session,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
