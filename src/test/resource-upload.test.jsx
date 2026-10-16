import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../App'
import ModuleResources from '../components/ModuleResources'
import { createSafeModuleSlug } from '../data/resourceRepository'
import {
  formatFileSize,
  sanitizeFilename,
  validateResourceFile,
} from '../lib/resourceValidation'

afterEach(() => {
  cleanup()
  window.history.pushState({}, '', '/')
})

describe('persistent resource layer', () => {
  it('validates the Milestone 1 file types and 25 MB limit', () => {
    expect(
      validateResourceFile(
        new File(['pdf'], 'guide.pdf', { type: 'application/pdf' }),
      ),
    ).toBeNull()
    expect(
      validateResourceFile(
        new File(['image'], 'image.jpeg', { type: 'image/jpeg' }),
      ),
    ).toBeNull()
    expect(
      validateResourceFile(
        new File(['video'], 'video.mp4', { type: 'video/mp4' }),
      ),
    ).toMatch(/Unsupported file type/)
    const largeFile = new File(['x'], 'large.pdf', { type: 'application/pdf' })
    Object.defineProperty(largeFile, 'size', { value: 25 * 1024 * 1024 + 1 })
    expect(validateResourceFile(largeFile)).toMatch(/25 MB/)
  })

  it('sanitizes unsafe filenames without dropping the allowed extension', () => {
    expect(sanitizeFilename('../../Compression FT (Final)!!.PDF')).toBe(
      'Compression-FT-Final.pdf',
    )
    expect(formatFileSize(2 * 1024 * 1024)).toBe('2.0 MB')
  })

  it('creates safe module slugs for founder-created module containers', () => {
    expect(createSafeModuleSlug('  MIS Bunion & Lapidus  ')).toBe(
      'mis-bunion-lapidus',
    )
    expect(createSafeModuleSlug('Compression FT™ Screw')).toBe(
      'compression-ft-screw',
    )
  })

  it('upgrades the existing Upload Knowledge workflow and waits for configuration', () => {
    window.history.pushState({}, '', '/library')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Upload Knowledge' }))
    expect(
      screen.getByRole('dialog', { name: 'Upload Knowledge' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Persistent uploads need Supabase configuration/i),
    ).toBeInTheDocument()
  })

  it('shows a resource only in its associated learning category', () => {
    const resource = {
      id: 'r1',
      category: 'procedure',
      title: 'Procedure Guide',
      original_filename: 'procedure-guide.pdf',
      mime_type: 'application/pdf',
      size_bytes: 2048,
      review_status: 'pending_review',
    }
    const { rerender } = render(
      <ModuleResources
        category="anatomy"
        resources={[resource]}
        loading={false}
        error=""
      />,
    )
    expect(screen.queryByText('Procedure Guide')).not.toBeInTheDocument()
    rerender(
      <ModuleResources
        category="procedure"
        resources={[resource]}
        loading={false}
        error=""
      />,
    )
    expect(screen.getByText('Procedure Guide')).toBeInTheDocument()
    expect(screen.getByText('Pending Review')).toBeInTheDocument()
  })
})
