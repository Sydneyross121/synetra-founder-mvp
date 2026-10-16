import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabasePublishableKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY
)?.trim()

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabasePublishableKey,
)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

export const synetraOrganizationId =
  import.meta.env.VITE_SYNETRA_ORGANIZATION_ID ||
  '10000000-0000-4000-8000-000000000001'

export const compressionFtModuleId =
  import.meta.env.VITE_COMPRESSION_FT_MODULE_ID ||
  '20000000-0000-4000-8000-000000000001'
