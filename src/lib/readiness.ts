import type { Representative, ReadinessStatus } from '../data/educatorData'

export function readinessStatus(score: number | null): ReadinessStatus {
  if (score === null) return 'Not assessed'
  if (score >= 90) return 'Strong'
  if (score >= 80) return 'On Track'
  if (score >= 70) return 'Suggested Review'
  return 'Priority Review'
}

export function evidenceLabel(count: number) {
  if (count === 0) return 'No evidence'
  if (count < 3) return 'Sparse evidence'
  if (count < 6) return 'Developing evidence'
  return 'Sufficient evidence'
}

export function filterRepresentatives(
  rows: Representative[],
  filters: Record<string, string>,
) {
  return rows.filter((rep) =>
    Object.entries(filters).every(
      ([key, value]) =>
        !value ||
        value === 'All' ||
        String(rep[key as keyof Representative]) === value,
    ),
  )
}

export function readinessSummary(rows: Representative[]) {
  const assessed = rows.filter((rep) => rep.score !== null)
  const average = assessed.length
    ? Math.round(
        assessed.reduce((sum, rep) => sum + (rep.score ?? 0), 0) /
          assessed.length,
      )
    : null
  return {
    average,
    assessed: assessed.length,
    ready: assessed.filter((rep) => readinessStatus(rep.score) === 'Strong')
      .length,
    attention: assessed.filter((rep) =>
      ['Suggested Review', 'Priority Review'].includes(
        readinessStatus(rep.score),
      ),
    ).length,
    notAssessed: rows.length - assessed.length,
  }
}
