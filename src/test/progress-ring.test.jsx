import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import ProgressRing from '../components/ProgressRing'

afterEach(cleanup)

describe('ProgressRing', () => {
  it.each([0, 25, 50, 82, 100])(
    'uses the displayed %s%% as its visual fill',
    (progress) => {
      render(
        <ProgressRing className="testRing" progress={progress}>
          {progress}%
        </ProgressRing>,
      )

      const ring = screen.getByLabelText(`${progress}% learning path progress`)
      expect(ring).toHaveAttribute('data-progress', String(progress))
      expect(ring.style.getPropertyValue('--progress')).toBe(`${progress}%`)
      expect(ring).toHaveTextContent(`${progress}%`)
    },
  )

  it('clamps invalid progress values to the supported range', () => {
    const { rerender } = render(
      <ProgressRing className="testRing" progress={-10}>
        test
      </ProgressRing>,
    )
    expect(screen.getByLabelText('0% learning path progress')).toHaveAttribute(
      'data-progress',
      '0',
    )

    rerender(
      <ProgressRing className="testRing" progress={120}>
        test
      </ProgressRing>,
    )
    expect(
      screen.getByLabelText('100% learning path progress'),
    ).toHaveAttribute('data-progress', '100')
  })
})
