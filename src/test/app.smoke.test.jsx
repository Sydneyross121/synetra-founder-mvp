import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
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

describe('Synetra critical routes', () => {
  it.each([
    ['/', 'Good morning, Sydney'],
    ['/library', 'Knowledge Library'],
    ['/library/foot-ankle', 'Foot & Ankle'],
    ['/library/foot-ankle/compression-ft', 'Compression FT Screw System'],
    ['/calendar', 'Preparation starts with what’s ahead.'],
    ['/personal-coach', 'Prepare with focused guidance.'],
  ])('renders %s', (route, heading) => {
    renderRoute(route)
    expect(
      screen.getByRole('heading', { name: heading, level: 1 }),
    ).toBeInTheDocument()
  })

  it('routes Today’s Focus to the Compression FT module', () => {
    renderRoute('/')
    fireEvent.click(
      screen.getByRole('button', { name: /Start Today's Focus/i }),
    )
    expect(
      screen.getByRole('heading', {
        name: 'Compression FT Screw System',
        level: 1,
      }),
    ).toBeInTheDocument()
  })

  it('updates learning progress after a review activity', () => {
    renderRoute('/library/foot-ankle/compression-ft')
    expect(
      screen.getByText('0%', { selector: '.caseOverallRing strong' }),
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Mark Reviewed' }))
    expect(
      screen.getByText('10%', { selector: '.caseOverallRing strong' }),
    ).toBeInTheDocument()
  })

  it('opens and closes the case resource dialog', () => {
    renderRoute('/library/foot-ankle/compression-ft')
    fireEvent.click(screen.getByRole('button', { name: 'View Uploads' }))
    expect(
      screen.getByRole('dialog', { name: 'Compression FT Resources' }),
    ).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'Close Compression FT Resources' }),
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders a useful not-found route', () => {
    renderRoute('/missing-page')
    expect(
      screen.getByRole('heading', {
        name: 'That Synetra page is not available.',
      }),
    ).toBeInTheDocument()
  })
})
