import {
  compressionFtModuleId,
  isSupabaseConfigured,
  supabase,
  synetraOrganizationId,
} from '../lib/supabaseClient'
import { sanitizeFilename } from '../lib/resourceValidation'

const BUCKET = 'educational-resources'

function requireClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured for persistent uploads yet.')
  }
  return supabase
}

export async function listModuleResources(moduleId = compressionFtModuleId) {
  if (!isSupabaseConfigured || !supabase) return []
  const { data, error } = await supabase
    .from('resources')
    .select('*')
    .eq('learning_module_id', moduleId)
    .eq('upload_status', 'available')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function uploadModuleResource({
  file,
  title,
  category,
  kind = 'product_document',
  moduleId = compressionFtModuleId,
}) {
  const client = requireClient()
  const { data: authData, error: authError } = await client.auth.getUser()
  if (authError || !authData.user)
    throw new Error('Sign in before uploading a resource.')

  const resourceId = crypto.randomUUID()
  const safeFilename = sanitizeFilename(file.name)
  const storagePath = `${synetraOrganizationId}/${moduleId}/${resourceId}/${safeFilename}`
  const record = {
    id: resourceId,
    organization_id: synetraOrganizationId,
    learning_module_id: moduleId,
    category,
    uploaded_by: authData.user.id,
    title: title.trim(),
    original_filename: file.name,
    kind,
    storage_bucket: BUCKET,
    storage_path: storagePath,
    mime_type: file.type,
    size_bytes: file.size,
    upload_status: 'pending',
    review_status: 'pending_review',
  }

  const { error: insertError } = await client.from('resources').insert(record)
  if (insertError) throw insertError

  const { error: uploadError } = await client.storage
    .from(BUCKET)
    .upload(storagePath, file, { contentType: file.type, upsert: false })

  if (uploadError) {
    await client
      .from('resources')
      .update({ upload_status: 'failed' })
      .eq('id', resourceId)
    throw new Error(
      `File upload failed. The resource was marked for retry. ${uploadError.message}`,
    )
  }

  const { data, error: finalizeError } = await client
    .from('resources')
    .update({ upload_status: 'available' })
    .eq('id', resourceId)
    .select()
    .single()

  if (finalizeError) {
    throw new Error(
      'The file was stored, but its database record could not be finalized. Contact an administrator before retrying.',
    )
  }
  return data
}

export async function createResourceSignedUrl(resource, expiresIn = 300) {
  const client = requireClient()
  const { data, error } = await client.storage
    .from(resource.storage_bucket || BUCKET)
    .createSignedUrl(resource.storage_path, expiresIn)
  if (error) throw error
  return data.signedUrl
}
