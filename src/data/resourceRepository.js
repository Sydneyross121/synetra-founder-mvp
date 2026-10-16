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

export async function listOrganizationResources() {
  if (!isSupabaseConfigured || !supabase) return []
  const { data, error } = await supabase
    .from('resources')
    .select(
      '*, module:learning_modules!inner(id, title, slug, anatomical_region)',
    )
    .eq('organization_id', synetraOrganizationId)
    .eq('upload_status', 'available')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function listLearningModules() {
  if (!isSupabaseConfigured || !supabase) return []
  const { data, error } = await supabase
    .from('learning_modules')
    .select('id, organization_id, title, slug, anatomical_region, status')
    .eq('organization_id', synetraOrganizationId)
    .eq('status', 'active')
    .order('anatomical_region')
    .order('title')
  if (error) throw error
  return data ?? []
}

export function createSafeModuleSlug(title) {
  return title
    .replace(/[™®©]/g, '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

export async function createLearningModule({ title, anatomicalRegion }) {
  const client = requireClient()
  const cleanTitle = title.trim()
  const baseSlug = createSafeModuleSlug(cleanTitle)
  if (!cleanTitle) throw new Error('Enter a module name.')
  if (!anatomicalRegion) throw new Error('Select an anatomical region.')
  if (!baseSlug)
    throw new Error('Enter a module name containing letters or numbers.')

  const record = {
    organization_id: synetraOrganizationId,
    title: cleanTitle,
    slug: baseSlug,
    anatomical_region: anatomicalRegion,
    status: 'active',
  }
  let result = await client
    .from('learning_modules')
    .insert(record)
    .select('id, organization_id, title, slug, anatomical_region, status')
    .single()

  if (result.error?.code === '23505') {
    result = await client
      .from('learning_modules')
      .insert({
        ...record,
        slug: `${baseSlug}-${crypto.randomUUID().slice(0, 6)}`,
      })
      .select('id, organization_id, title, slug, anatomical_region, status')
      .single()
  }
  if (result.error) throw result.error
  return result.data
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
  if (!moduleId) throw new Error('Select a module or procedure.')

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
