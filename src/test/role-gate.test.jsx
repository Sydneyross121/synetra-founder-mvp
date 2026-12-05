import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import RoleGate from '../components/RoleGate'
import { useAuth } from '../context/AuthContext'

vi.mock('../context/AuthContext', () => ({
  useAuth: vi.fn(),
}))

function renderEducatorRoute() {
  render(
    <MemoryRouter initialEntries={['/educator']}>
      <Routes>
        <Route
          path="/dashboard"
          element={<div>Representative dashboard</div>}
        />
        <Route
          path="/educator"
          element={
            <RoleGate allowedRoles={['owner', 'admin', 'educator']}>
              <div>Educator workspace</div>
            </RoleGate>
          }
        />
      </Routes>
    </MemoryRouter>,
  )
}

describe('RoleGate', () => {
  beforeEach(() => vi.clearAllMocks())
  afterEach(cleanup)

  it.each(['owner', 'admin', 'educator'])(
    'allows the %s role into the educator workspace',
    (role) => {
      useAuth.mockReturnValue({ configured: true, role })
      renderEducatorRoute()
      expect(screen.getByText('Educator workspace')).toBeInTheDocument()
    },
  )

  it('redirects a representative away from the educator workspace', () => {
    useAuth.mockReturnValue({ configured: true, role: 'learner' })
    renderEducatorRoute()
    expect(screen.getByText('Representative dashboard')).toBeInTheDocument()
    expect(screen.queryByText('Educator workspace')).not.toBeInTheDocument()
  })
})
