import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Footprints,
  Bone,
  Activity,
  Dumbbell,
  MoveRight,
  Upload,
  FileText,
  ExternalLink,
} from 'lucide-react'

import Sidebar from '../components/Sidebar'
import ResourceUploadModal from '../components/ResourceUploadModal'
import { anatomicalRegions } from '../data/demoData'
import { useModuleResources } from '../hooks/useModuleResources'
import { createResourceSignedUrl } from '../data/resourceRepository'
import '../styles/Library.css'

const regionIcons = {
  footprints: Footprints,
  bone: Bone,
  activity: Activity,
  dumbbell: Dumbbell,
}

export default function Library() {
  const navigate = useNavigate()
  const [uploadOpen, setUploadOpen] = useState(false)
  const [openingId, setOpeningId] = useState(null)
  const [openError, setOpenError] = useState('')
  const {
    resources,
    loading: resourcesLoading,
    error: resourcesError,
  } = useModuleResources(null)
  const demoResources = [
    {
      id: 'demo-surgical-technique',
      name: 'Compression FT Surgical Technique.pdf',
      type: 'Surgical Technique',
      region: 'Foot & Ankle',
      procedure: 'Compression FT Screw',
      demo: true,
    },
  ]
  const uploadedResources = [
    ...resources.map((resource) => ({
      ...resource,
      name: resource.title,
      type:
        resource.review_status === 'pending_review'
          ? 'Pending Review'
          : 'Approved',
      region: resource.module?.anatomical_region || 'Unknown region',
      procedure: resource.module?.title || 'Unknown module',
    })),
    ...demoResources,
  ]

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

  return (
    <div className="libraryPage">
      <Sidebar />

      <main className="libraryMain">
        <header className="libraryHeader">
          <div>
            <span className="libraryEyebrow">LIBRARY</span>
            <h1>Knowledge Library</h1>

            <p>
              Explore and organize your organization&apos;s knowledge by
              anatomical region.
            </p>
          </div>

          <button
            className="libraryUploadButton"
            type="button"
            onClick={() => setUploadOpen(true)}
          >
            <Upload size={18} />
            Upload Knowledge
          </button>
        </header>

        <section className="libraryIntro">
          <div>
            <h2>Build expertise by anatomical region.</h2>

            <p>
              Procedures, devices, anatomy, Expert Learning Profiles, and
              educational resources stay organized around the clinical areas you
              support.
            </p>
          </div>

          <div className="libraryStat">
            <strong>7</strong>
            <span>Regions Available</span>
          </div>
        </section>

        <section className="regionGrid">
          {anatomicalRegions.map((region) => {
            const Icon = regionIcons[region.icon]

            return (
              <button
                key={region.name}
                className={`regionCard ${
                  region.name === 'Foot & Ankle' ? 'featuredRegion' : ''
                }`}
                type="button"
                disabled={region.name !== 'Foot & Ankle'}
                title={
                  region.name !== 'Foot & Ankle'
                    ? 'Coming in a future Synetra phase'
                    : undefined
                }
                onClick={() => {
                  if (region.name === 'Foot & Ankle') {
                    navigate('/library/foot-ankle')
                  }
                }}
              >
                <div className="regionCardTop">
                  <div className="regionIcon">
                    <Icon size={25} />
                  </div>

                  <span className="regionStatus">{region.status}</span>
                </div>

                <div className="regionContent">
                  <h3>{region.name}</h3>

                  <p>{region.description}</p>
                </div>

                <div className="regionProgress">
                  <div className="regionProgressHeader">
                    <span>Competency</span>
                    <strong>{region.competency}%</strong>
                  </div>

                  <div className="regionProgressTrack">
                    <div
                      className="regionProgressFill"
                      style={{ width: `${region.competency}%` }}
                    />
                  </div>
                </div>

                <div className="regionCardFooter">
                  <span>
                    {region.name === 'Foot & Ankle'
                      ? 'Explore procedures'
                      : 'Coming Soon'}
                  </span>

                  <MoveRight size={18} />
                </div>
              </button>
            )
          })}
        </section>
        <section className="uploadedResourcesSection">
          <div className="uploadedResourcesHeader">
            <div>
              <span className="libraryEyebrow">YOUR KNOWLEDGE</span>
              <h2>Uploaded Resources</h2>

              <p>
                Materials you've added to help consolidate case, product, and
                procedural information.
              </p>
            </div>
          </div>

          <div className="resourceGrid">
            {resourcesLoading && (
              <p className="libraryResourceState">
                Loading persistent resources…
              </p>
            )}
            {resourcesError && (
              <p className="libraryResourceState error" role="alert">
                {resourcesError}
              </p>
            )}
            {openError && (
              <p className="libraryResourceState error" role="alert">
                {openError}
              </p>
            )}
            {uploadedResources.map((resource) => (
              <div className="resourceCard" key={resource.id}>
                <div className="resourceIcon">
                  <FileText size={21} />
                </div>

                <div className="resourceInformation">
                  <strong>{resource.name}</strong>

                  <span>
                    {resource.region} · {resource.procedure}
                  </span>
                </div>

                <div className="resourceActions">
                  <span
                    className={`resourceType ${resource.demo ? 'demo' : ''}`}
                  >
                    {resource.type}
                  </span>
                  {!resource.demo && (
                    <button
                      className="resourceOpenButton"
                      type="button"
                      onClick={() => openResource(resource)}
                      disabled={openingId === resource.id}
                      aria-label={`Open ${resource.name}`}
                    >
                      {openingId === resource.id ? 'Opening…' : 'Open'}
                      <ExternalLink size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
        {uploadOpen && (
          <ResourceUploadModal onClose={() => setUploadOpen(false)} />
        )}
      </main>
    </div>
  )
}
