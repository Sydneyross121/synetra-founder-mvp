import {
  default as React,
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react'
import { competencyCategories } from '../data/demoData'

const CompetencyContext = createContext(null)

export const startingScores = Object.fromEntries(
  competencyCategories.map(({ key, startingScore }) => [key, startingScore]),
)

export function CompetencyProvider({ children }) {
  const [scores, setScores] = useState(startingScores)

  const [completedActivities, setCompletedActivities] = useState({})
  const [demoResetVersion, setDemoResetVersion] = useState(0)

  function completeActivity(activityId, category, points) {
    if (completedActivities[activityId]) {
      return
    }

    setCompletedActivities((current) => ({
      ...current,
      [activityId]: true,
    }))

    setScores((current) => ({
      ...current,
      [category]: Math.min(100, current[category] + points),
    }))
  }

  function resetDemoState() {
    setScores(startingScores)
    setCompletedActivities({})
    setDemoResetVersion((version) => version + 1)
  }

  const overall = useMemo(() => {
    const values = Object.values(scores)

    const total = values.reduce((sum, value) => sum + value, 0)

    return Math.round(total / values.length)
  }, [scores])

  const caseProgress = Math.round(
    (Object.keys(completedActivities).length / 10) * 100,
  )

  return (
    <CompetencyContext.Provider
      value={{
        scores,
        overall,
        completedActivities,
        caseProgress,
        completeActivity,
        resetDemoState,
        demoResetVersion,
      }}
    >
      {children}
    </CompetencyContext.Provider>
  )
}

export function useCompetency() {
  const context = useContext(CompetencyContext)

  if (!context) {
    throw new Error('useCompetency must be used inside CompetencyProvider')
  }

  return context
}
