import React, { useState } from 'react'
import { ExternalLink, FileText } from 'lucide-react'
import { createResourceSignedUrl } from '../data/resourceRepository'

export default function ModuleResources({
  category,
  resources,
  loading,
  error,
}) {
  const [openingId, setOpeningId] = useState(null)
  const [openError, setOpenError] = useState('')
  const matching = resources.filter(
    (resource) => resource.category === category,
  )

  async function openResource(resource) {
    const previewWindow = window.open('', '_blank')
    if (previewWindow) previewWindow.opener = null
    setOpeningId(resource.id)
    setOpenError('')
    try {
      const signedUrl = await createResourceSignedUrl(resource)
      if (previewWindow) previewWindow.location.href = signedUrl
      else window.location.assign(signedUrl)
    } catch (resourceError) {
      previewWindow?.close()
      setOpenError(
        resourceError.message || 'This private resource could not be opened.',
      )
    } finally {
      setOpeningId(null)
    }
  }

  if (!loading && !error && matching.length === 0) return null

  return (
    <section className="moduleResources" aria-label="Uploaded resources">
      <div className="moduleResourcesHeader">
        <div>
          <span className="caseEyebrow">UPLOADED RESOURCES</span>
          <h3>Resources connected to this learning category</h3>
        </div>
        <span className="pendingReviewKey">
          Founder view · Pending Review visible
        </span>
      </div>
      {loading && <p className="resourceState">Loading resources…</p>}
      {error && (
        <p className="resourceState error" role="alert">
          {error}
        </p>
      )}
      {openError && (
        <p className="resourceState error" role="alert">
          {openError}
        </p>
      )}
      <div className="moduleResourceList">
        {matching.map((resource) => (
          <article className="moduleResourceCard" key={resource.id}>
            <div className="moduleResourceIcon">
              <FileText size={19} />
            </div>
            <div>
              <strong>{resource.title}</strong>
              <span>{resource.original_filename}</span>
              <small>
                {resource.mime_type} ·{' '}
                {Math.max(1, Math.round(resource.size_bytes / 1024))} KB
              </small>
            </div>
            <span className="reviewStatus">
              {resource.review_status === 'pending_review'
                ? 'Pending Review'
                : 'Approved'}
            </span>
            <button
              type="button"
              onClick={() => openResource(resource)}
              disabled={openingId === resource.id}
            >
              {openingId === resource.id ? 'Opening…' : 'Open'}
              <ExternalLink size={14} />
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
