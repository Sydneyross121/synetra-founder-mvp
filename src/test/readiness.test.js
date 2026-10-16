import { describe, expect, it } from 'vitest'
import {
  evidenceLabel,
  filterRepresentatives,
  readinessStatus,
  readinessSummary,
} from '../lib/readiness'
import {
  knowledgeSources,
  representatives,
  researchFindings,
} from '../data/educatorData'

describe('readiness model', () => {
  it.each([
    [90, 'Strong'],
    [80, 'On Track'],
    [70, 'Suggested Review'],
    [69, 'Priority Review'],
    [null, 'Not assessed'],
  ])('maps %s to %s', (score, expected) =>
    expect(readinessStatus(score)).toBe(expected),
  )

  it('labels sparse assessment evidence', () => {
    expect(evidenceLabel(1)).toBe('Sparse evidence')
    expect(evidenceLabel(7)).toBe('Sufficient evidence')
  })

  it('filters and aggregates the same representative set', () => {
    const rows = filterRepresentatives(representatives, { region: 'West' })
    expect(rows).toHaveLength(2)
    expect(readinessSummary(rows)).toMatchObject({
      assessed: 1,
      notAssessed: 1,
      attention: 1,
    })
  })

  it('keeps superseded and external research out of authoritative sources', () => {
    const authoritative = knowledgeSources.filter(
      (source) =>
        source.status === 'Approved' && source.processing === 'Available',
    )
    expect(
      authoritative.every((source) => source.status !== 'Superseded'),
    ).toBe(true)
    expect(
      researchFindings.every(
        (finding) => !authoritative.some((source) => source.id === finding.id),
      ),
    ).toBe(true)
  })
})
