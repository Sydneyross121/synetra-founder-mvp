import React from 'react'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import EducatorDashboard from '../pages/EducatorDashboard'
import { CompetencyProvider } from '../context/CompetencyContext'

afterEach(cleanup)
const renderDashboard = () =>
  render(
    <MemoryRouter>
      <CompetencyProvider>
        <EducatorDashboard />
      </CompetencyProvider>
    </MemoryRouter>,
  )

describe('Medical Education Director dashboard', () => {
  it('renders organization readiness and separates sparse evidence', () => {
    renderDashboard()
    expect(
      screen.getByRole('heading', { name: 'Overview' }),
    ).toBeInTheDocument()
    expect(screen.getByText('ORGANIZATION READINESS')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Readiness' }))
    expect(screen.getAllByText('Sparse evidence').length).toBeGreaterThan(0)
  })

  it('filters metrics and handles an empty state', () => {
    renderDashboard()
    const filters = screen.getByRole('region', { name: 'Dashboard filters' })
    fireEvent.change(within(filters).getByLabelText('Product'), {
      target: { value: 'MIS Bunion' },
    })
    expect(
      within(filters).getByText('1 representatives in view'),
    ).toBeInTheDocument()
    fireEvent.change(within(filters).getByLabelText('Team'), {
      target: { value: 'Northeast Foot & Ankle' },
    })
    expect(
      screen.getByText('No results match these filters.'),
    ).toBeInTheDocument()
  })

  it('opens a gap, explains evidence, and creates a draft assignment', () => {
    renderDashboard()
    fireEvent.click(
      screen.getByRole('button', {
        name: /Approved patient-selection criteria/i,
      }),
    )
    const dialog = screen.getByRole('dialog', { name: /gap details/i })
    expect(
      within(dialog).getByText(
        /Full private coaching transcript is not available/i,
      ),
    ).toBeInTheDocument()
    fireEvent.click(
      within(dialog).getByRole('button', { name: 'Create draft assignment' }),
    )
    expect(
      screen.getByRole('heading', { name: 'Education Assignments' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Draft assignment created/)).toBeInTheDocument()
  })

  it('shows approved, in-review, and superseded source states', () => {
    renderDashboard()
    fireEvent.click(screen.getByRole('button', { name: 'Knowledge Base' }))
    expect(screen.getAllByText('Approved').length).toBeGreaterThan(0)
    expect(screen.getAllByText('In review').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Superseded').length).toBeGreaterThan(0)
  })

  it('labels all external research as outside approved knowledge', () => {
    renderDashboard()
    fireEvent.click(screen.getByRole('button', { name: 'Research Review' }))
    expect(
      screen.getByText('Separated from approved internal knowledge'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/never influence readiness scoring/i),
    ).toBeInTheDocument()
  })
})
