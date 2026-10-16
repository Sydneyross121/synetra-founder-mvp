import { useCallback, useEffect, useState } from 'react'
import { listModuleResources } from '../data/resourceRepository'

export function announceResourcesChanged() {
  window.dispatchEvent(new Event('synetra:resources-changed'))
}

export function useModuleResources() {
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setResources(await listModuleResources())
    } catch (resourceError) {
      setError(resourceError.message || 'Resources could not be loaded.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
    window.addEventListener('synetra:resources-changed', refresh)
    return () =>
      window.removeEventListener('synetra:resources-changed', refresh)
  }, [refresh])

  return { resources, loading, error, refresh }
}
