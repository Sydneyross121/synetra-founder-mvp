export const MAX_RESOURCE_BYTES = 25 * 1024 * 1024

export const allowedResourceTypes = {
  'application/pdf': ['pdf'],
  'image/png': ['png'],
  'image/jpeg': ['jpg', 'jpeg'],
}

export const resourceCategories = [
  { value: 'anatomy', label: 'Anatomy' },
  { value: 'instrumentation', label: 'Instrumentation' },
  { value: 'procedure', label: 'Procedure' },
  { value: 'complications', label: 'Complications' },
  { value: 'device_knowledge', label: 'Device Knowledge' },
]

export function sanitizeFilename(filename) {
  const parts = filename.normalize('NFKD').split('.')
  const extension = parts.length > 1 ? parts.pop().toLowerCase() : ''
  const base = parts
    .join('.')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 180)
  return `${base || 'resource'}${extension ? `.${extension}` : ''}`
}

export function validateResourceFile(file) {
  if (!file) return 'Choose a PDF, PNG, JPG, or JPEG file.'
  const extension = file.name.split('.').pop()?.toLowerCase() || ''
  const allowedExtensions = allowedResourceTypes[file.type]
  if (!allowedExtensions?.includes(extension)) {
    return 'Unsupported file type. Choose a PDF, PNG, JPG, or JPEG file.'
  }
  if (file.size <= 0) return 'The selected file is empty.'
  if (file.size > MAX_RESOURCE_BYTES)
    return 'The selected file exceeds the 25 MB limit.'
  return null
}

export function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
