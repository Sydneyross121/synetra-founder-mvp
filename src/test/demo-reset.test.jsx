import React from 'react'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../App'

afterEach(cleanup)

describe('founder demo reset', () => {
  it('requires confirmation and resets case activity, quiz attempts, competency, and dashboard progress', () => {
    window.history.pushState({}, '', '/library/foot-ankle/compression-ft')
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Mark Reviewed' }))
    fireEvent.click(screen.getByRole('button', { name: 'Knowledge Check' }))
    fireEvent.click(screen.getByRole('button', { name: 'Talus and calcaneus' }))
    expect(
      screen.getByLabelText('20% learning path progress'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('83%', { selector: '.liveCompetency strong' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Reset Demo State' }))
    const confirmation = screen.getByRole('dialog', {
      name: 'Reset Demo State?',
    })
    expect(
      within(confirmation).getByText(/will not delete/i),
    ).toBeInTheDocument()
    fireEvent.click(
      within(confirmation).getByRole('button', { name: 'Cancel' }),
    )
    expect(
      screen.getByLabelText('20% learning path progress'),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Reset Demo State' }))
    fireEvent.click(
      within(
        screen.getByRole('dialog', { name: 'Reset Demo State?' }),
      ).getByRole('button', { name: 'Reset Demo State' }),
    )

    expect(
      screen.getByLabelText('0% learning path progress'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('82%', { selector: '.liveCompetency strong' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Mark Reviewed' })).toBeEnabled()

    fireEvent.click(screen.getByRole('link', { name: 'Dashboard' }))
    expect(
      screen.getByLabelText('0% learning path progress'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('82%', { selector: '.competencyScoreRing strong' }),
    ).toBeInTheDocument()
  })
})
