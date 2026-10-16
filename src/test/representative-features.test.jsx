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

function renderRoute(route) {
  window.history.pushState({}, '', route)
  return render(<App />)
}

afterEach(() => {
  cleanup()
  window.history.pushState({}, '', '/')
})

describe('representative demo features', () => {
  it('keeps Today’s Focus and replaces Current Case with Upcoming Schedule', () => {
    renderRoute('/dashboard')
    expect(screen.getByText("TODAY'S FOCUS")).toBeInTheDocument()
    expect(screen.getByText('UPCOMING SCHEDULE')).toBeInTheDocument()
    expect(screen.queryByText('CURRENT CASE')).not.toBeInTheDocument()
  })

  it('opens the calendar and links the Compression FT event to its module', () => {
    renderRoute('/dashboard')
    fireEvent.click(screen.getByRole('button', { name: 'View Calendar' }))
    expect(
      screen.getByRole('heading', {
        name: 'Preparation starts with what’s ahead.',
      }),
    ).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'Review Learning Path' }),
    )
    expect(
      screen.getByRole('heading', {
        name: 'Compression FT Screw System',
        level: 1,
      }),
    ).toBeInTheDocument()
  })

  it('explains the readiness scale while progress remains independent', () => {
    renderRoute('/dashboard')
    expect(
      screen.getByText('0%', { selector: '.focusProgress' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('82%', { selector: '.competencyScoreRing strong' }),
    ).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'How is this calculated?' }),
    )
    const dialog = screen.getByRole('dialog', { name: 'Learning Readiness' })
    expect(within(dialog).getByText('90–100%')).toBeInTheDocument()
    expect(within(dialog).getByText('Strong')).toBeInTheDocument()
    expect(
      within(dialog).getByText(/not a measure of clinical competency/i),
    ).toBeInTheDocument()
  })

  it.each([
    ['Quiz me on my Suggested Review', 'Instrumentation check'],
    ['Explain guidewire placement', 'Guidewire placement overview'],
    ['Review tomorrow’s case', 'Tomorrow’s preparation plan'],
    ['Ask about Dr. Smith’s expert advice', 'Expert Advice in context'],
  ])('responds to the Personal Coach action %s', (action, response) => {
    renderRoute('/personal-coach')
    fireEvent.click(screen.getByRole('button', { name: action }))
    expect(screen.getByRole('heading', { name: response })).toBeInTheDocument()
    expect(screen.getByText(/Source \/ context:/)).toBeInTheDocument()
  })
})
