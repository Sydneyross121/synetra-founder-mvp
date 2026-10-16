import React, { useEffect, useMemo, useState } from 'react'
import { FileText, Plus, Upload } from 'lucide-react'
import AccessibleModal from './AccessibleModal'
import {
  createLearningModule,
  listLearningModules,
  uploadModuleResource,
} from '../data/resourceRepository'
import { anatomicalRegions } from '../data/demoData'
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
  const [region, setRegion] = useState('')
  const [moduleId, setModuleId] = useState('')
  const [modules, setModules] = useState([])
  const [modulesStatus, setModulesStatus] = useState('loading')
  const [category, setCategory] = useState('')
  const [kind, setKind] = useState('product_document')
  const [acknowledged, setAcknowledged] = useState(false)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [creatingModule, setCreatingModule] = useState(false)
  const [newModuleTitle, setNewModuleTitle] = useState('')
  const [newModuleRegion, setNewModuleRegion] = useState('')
  const [moduleMessage, setModuleMessage] = useState('')

  const regionNames = useMemo(
    () => anatomicalRegions.map((item) => item.name),
    [],
  )
  const availableModules = modules.filter(
    (module) => module.anatomical_region === region,
  )

  useEffect(() => {
    if (!isSupabaseConfigured) return
    listLearningModules()
      .then((items) => {
        setModules(items)
        setModulesStatus('ready')
      })
      .catch((error) => {
        setModulesStatus('error')
        setMessage(error.message || 'Learning modules could not be loaded.')
      })
  }, [])

  function selectFile(event) {
    const nextFile = event.target.files?.[0] ?? null
    setFile(nextFile)
    setMessage(nextFile ? validateResourceFile(nextFile) || '' : '')
    if (nextFile && !title) setTitle(nextFile.name.replace(/\.[^.]+$/, ''))
  }

  function selectRegion(nextRegion) {
    setRegion(nextRegion)
    setModuleId('')
  }

  async function saveNewModule(event) {
    event.preventDefault()
    setModulesStatus('creating')
    setModuleMessage('Creating the module container…')
    try {
      const module = await createLearningModule({
        title: newModuleTitle,
        anatomicalRegion: newModuleRegion,
      })
      setModules((current) => [...current, module])
      setRegion(module.anatomical_region)
      setModuleId(module.id)
      setCreatingModule(false)
      setNewModuleTitle('')
      setNewModuleRegion('')
      setModulesStatus('ready')
      setModuleMessage(
        'Module container created and selected. Educational content has not been generated.',
      )
    } catch (error) {
      setModulesStatus('error')
      setModuleMessage(error.message || 'The module could not be created.')
    }
  }

  async function upload(event) {
    event.preventDefault()
    const fileError = validateResourceFile(file)
    if (fileError) return setMessage(fileError)
    if (!title.trim()) return setMessage('Enter a title for this resource.')
    if (!region) return setMessage('Select an anatomical region.')
    if (!moduleId) return setMessage('Select a module or procedure.')
    if (!category) return setMessage('Select a learning category.')
    if (!acknowledged)
      return setMessage(
        'Confirm the educational-material and no-PHI acknowledgement.',
      )

    setStatus('uploading')
    setMessage('Securely uploading and associating this resource…')
    try {
      await uploadModuleResource({ file, title, category, kind, moduleId })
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
      description="Securely add an approved educational resource to the appropriate learning module."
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
        <>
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
                Anatomical Region
                <select
                  value={region}
                  onChange={(event) => selectRegion(event.target.value)}
                  required
                >
                  <option value="">Select a region</option>
                  {regionNames.map((name) => (
                    <option value={name} key={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="moduleSelectorGroup">
                <label>
                  Module / Procedure
                  <select
                    value={moduleId}
                    onChange={(event) => setModuleId(event.target.value)}
                    disabled={!region || modulesStatus === 'loading'}
                    required
                  >
                    <option value="">
                      {modulesStatus === 'loading'
                        ? 'Loading modules…'
                        : region
                          ? 'Select a module'
                          : 'Select a region first'}
                    </option>
                    {availableModules.map((module) => (
                      <option value={module.id} key={module.id}>
                        {module.title}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className="createModuleToggle"
                  onClick={() => {
                    setCreatingModule((current) => !current)
                    setNewModuleRegion(region)
                    setModuleMessage('')
                  }}
                >
                  <Plus size={15} /> Create New Module
                </button>
              </div>
              {region &&
                modulesStatus === 'ready' &&
                availableModules.length === 0 && (
                  <p className="moduleHelperText">
                    No active modules exist in this region yet. Create the
                    module container before uploading.
                  </p>
                )}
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
                or patient-identifiable information, and I am authorized to
                store and use it.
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

          {creatingModule && (
            <form className="createModulePanel" onSubmit={saveNewModule}>
              <div>
                <span className="libraryEyebrow">MODULE CONTAINER</span>
                <h3>Create New Module</h3>
                <p>
                  This creates an organized destination for resources. It does
                  not generate a learning page or educational content.
                </p>
              </div>
              <label>
                Module name
                <input
                  type="text"
                  value={newModuleTitle}
                  onChange={(event) => setNewModuleTitle(event.target.value)}
                  placeholder="Example: MIS Bunion"
                  required
                />
              </label>
              <label>
                Anatomical Region
                <select
                  value={newModuleRegion}
                  onChange={(event) => setNewModuleRegion(event.target.value)}
                  required
                >
                  <option value="">Select a region</option>
                  {regionNames.map((name) => (
                    <option value={name} key={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              {moduleMessage && (
                <p className="moduleCreationMessage" role="status">
                  {moduleMessage}
                </p>
              )}
              <div className="uploadActions">
                <button
                  className="cancelUploadButton"
                  type="button"
                  onClick={() => setCreatingModule(false)}
                >
                  Cancel
                </button>
                <button
                  className="confirmUploadButton"
                  type="submit"
                  disabled={modulesStatus === 'creating'}
                >
                  {modulesStatus === 'creating'
                    ? 'Creating…'
                    : 'Create Module Container'}
                </button>
              </div>
            </form>
          )}
          {!creatingModule && moduleMessage && (
            <p className="moduleCreationMessage" role="status">
              {moduleMessage}
            </p>
          )}
        </>
      )}
    </AccessibleModal>
  )
}
