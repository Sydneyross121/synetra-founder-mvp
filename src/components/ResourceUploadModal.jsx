import React, { useState } from 'react'
import { FileText, Upload } from 'lucide-react'
import AccessibleModal from './AccessibleModal'
import { uploadModuleResource } from '../data/resourceRepository'
import { announceResourcesChanged } from '../hooks/useModuleResources'
import { isSupabaseConfigured } from '../lib/supabaseClient'
import {
  formatFileSize,
  resourceCategories,
  validateResourceFile,
} from '../lib/resourceValidation'

const resourceKinds = [
  ['product_document', 'Product Document'],
  ['surgical_technique', 'Surgical Technique'],
  ['device_image', 'Device Image'],
  ['case_note', 'Case Note'],
  ['presentation', 'Presentation'],
  ['study_note', 'Study Note'],
  ['expert_resource', 'Expert Resource'],
]

export default function ResourceUploadModal({ onClose }) {
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [kind, setKind] = useState('product_document')
  const [acknowledged, setAcknowledged] = useState(false)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  function selectFile(event) {
    const nextFile = event.target.files?.[0] ?? null
    setFile(nextFile)
    setMessage(nextFile ? validateResourceFile(nextFile) || '' : '')
    if (nextFile && !title) setTitle(nextFile.name.replace(/\.[^.]+$/, ''))
  }

  async function upload(event) {
    event.preventDefault()
    const fileError = validateResourceFile(file)
    if (fileError) return setMessage(fileError)
    if (!title.trim()) return setMessage('Enter a title for this resource.')
    if (!category) return setMessage('Select a learning category.')
    if (!acknowledged)
      return setMessage(
        'Confirm the educational-material and no-PHI acknowledgement.',
      )

    setStatus('uploading')
    setMessage('Securely uploading and associating this resource…')
    try {
      await uploadModuleResource({ file, title, category, kind })
      setStatus('success')
      setMessage(
        'Upload complete. The resource is available as Pending Review.',
      )
      announceResourcesChanged()
    } catch (uploadError) {
      setStatus('error')
      setMessage(uploadError.message || 'The resource could not be uploaded.')
    }
  }

  return (
    <AccessibleModal
      title="Upload Knowledge"
      eyebrow="ADD KNOWLEDGE"
      description="Securely add an approved educational resource to the Compression FT learning module."
      onClose={onClose}
      className="resourceUploadModal"
    >
      {!isSupabaseConfigured ? (
        <div className="uploadSetupRequired" role="status">
          <strong>Persistent uploads need Supabase configuration.</strong>
          <p>
            The application is ready for project credentials. No file can be
            selected or transmitted until configuration is complete.
          </p>
        </div>
      ) : status === 'success' ? (
        <div className="uploadSuccess" role="status">
          <Upload size={24} />
          <h3>Resource uploaded</h3>
          <p>{message}</p>
          <button
            type="button"
            className="confirmUploadButton"
            onClick={onClose}
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={upload}>
          <div className="uploadForm">
            <label className="filePickerLabel">
              Educational file
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
                onChange={selectFile}
              />
              <small>PDF, PNG, JPG, or JPEG · maximum 25 MB</small>
            </label>
            {file && (
              <div className="selectedFile">
                <FileText size={19} />
                <div>
                  <strong>{file.name}</strong>
                  <span>
                    {file.type} · {formatFileSize(file.size)}
                  </span>
                </div>
              </div>
            )}
            <label>
              Resource title
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Example: Compression FT Surgical Technique"
              />
            </label>
            <label>
              Module / Procedure
              <select value="compression-ft" disabled>
                <option value="compression-ft">Compression FT Screw</option>
              </select>
            </label>
            <label>
              Learning category
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
              >
                <option value="">Select a category</option>
                {resourceCategories.map((item) => (
                  <option value={item.value} key={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Resource type
              <select
                value={kind}
                onChange={(event) => setKind(event.target.value)}
              >
                {resourceKinds.map(([value, label]) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="uploadAcknowledgement">
            <input
              type="checkbox"
              checked={acknowledged}
              onChange={(event) => setAcknowledged(event.target.checked)}
            />
            <span>
              I confirm this is approved educational material, contains no PHI
              or patient-identifiable information, and I am authorized to store
              and use it.
            </span>
          </label>
          {message && (
            <div
              className={`uploadFeedback ${status}`}
              role={status === 'error' ? 'alert' : 'status'}
            >
              {message}
            </div>
          )}
          <div className="uploadActions">
            <button
              className="cancelUploadButton"
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              className="confirmUploadButton"
              type="submit"
              disabled={status === 'uploading'}
            >
              <Upload size={17} />
              {status === 'uploading' ? 'Uploading…' : 'Upload Resource'}
            </button>
          </div>
        </form>
      )}
    </AccessibleModal>
  )
}
