import { useCallback, useEffect, useState } from 'react'
import { compressionFtModuleId } from '../lib/supabaseClient'
import {
  listModuleResources,
  listOrganizationResources,
} from '../data/resourceRepository'

export function announceResourcesChanged() {
  window.dispatchEvent(new Event('synetra:resources-changed'))
}

export function useModuleResources(moduleId = compressionFtModuleId) {
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setResources(
        moduleId
          ? await listModuleResources(moduleId)
          : await listOrganizationResources(),
      )
    } catch (resourceError) {
      setError(resourceError.message || 'Resources could not be loaded.')
    } finally {
      setLoading(false)
    }
  }, [moduleId])

  useEffect(() => {
    refresh()
    window.addEventListener('synetra:resources-changed', refresh)
    return () =>
      window.removeEventListener('synetra:resources-changed', refresh)
  }, [refresh])

  return { resources, loading, error, refresh }
}
