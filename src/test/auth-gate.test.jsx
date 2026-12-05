import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import AuthGate from '../components/AuthGate'
import { useAuth } from '../context/AuthContext'

vi.mock('../context/AuthContext', () => ({
  useAuth: vi.fn(),
}))

const defaultAuth = {
  configured: true,
  session: null,
  loading: false,
  role: null,
  authorizationLoading: false,
  authorizationError: '',
  passwordRecovery: false,
  signIn: vi.fn(),
  requestPasswordReset: vi.fn(),
  updatePassword: vi.fn(),
  finishPasswordRecovery: vi.fn(),
  signOut: vi.fn(),
}

describe('AuthGate password recovery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useAuth.mockReturnValue(defaultAuth)
  })

  it('requests a reset email without revealing whether the account exists', async () => {
    const requestPasswordReset = vi.fn().mockResolvedValue({ error: null })
    useAuth.mockReturnValue({ ...defaultAuth, requestPasswordReset })

    render(<AuthGate>Private application</AuthGate>)
    fireEvent.click(screen.getByRole('button', { name: /forgot password/i }))
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'founder@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: /send reset link/i }))

    await waitFor(() =>
      expect(requestPasswordReset).toHaveBeenCalledWith('founder@example.com'),
    )
    expect(screen.getByRole('status')).toHaveTextContent(
      /if an account exists/i,
    )
  })

  it('updates matching passwords during a recovery session', async () => {
    const updatePassword = vi.fn().mockResolvedValue({ error: null })
    const finishPasswordRecovery = vi.fn()
    useAuth.mockReturnValue({
      ...defaultAuth,
      session: { user: { id: 'founder' } },
      passwordRecovery: true,
      updatePassword,
      finishPasswordRecovery,
    })

    render(<AuthGate>Private application</AuthGate>)
    fireEvent.change(screen.getByLabelText('New password'), {
      target: { value: 'new-password-123' },
    })
    fireEvent.change(screen.getByLabelText('Confirm new password'), {
      target: { value: 'new-password-123' },
    })
    fireEvent.click(screen.getByRole('button', { name: /update password/i }))

    await waitFor(() =>
      expect(updatePassword).toHaveBeenCalledWith('new-password-123'),
    )
    expect(finishPasswordRecovery).toHaveBeenCalledOnce()
  })

  it('fails closed for a signed-in account without organization membership', () => {
    useAuth.mockReturnValue({
      ...defaultAuth,
      session: { user: { id: 'unassigned-user' } },
      authorizationError:
        'This account is not assigned to the Synetra organization.',
    })

    render(<AuthGate>Private application</AuthGate>)

    expect(
      screen.getByRole('heading', { name: 'Organization access required' }),
    ).toBeInTheDocument()
    expect(screen.queryByText('Private application')).not.toBeInTheDocument()
  })
})
