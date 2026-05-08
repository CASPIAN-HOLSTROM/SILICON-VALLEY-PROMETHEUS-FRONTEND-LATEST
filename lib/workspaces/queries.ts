import 'server-only'

import type { SupabaseClient } from '@supabase/supabase-js'

import type { Database, Json } from '@/lib/supabase/database'
import type { AssetItem, AssetKind, Project, SourceProfile } from '@/lib/types'

type TypedSupabaseClient = SupabaseClient<Database>
type ProjectRow = Database['public']['Tables']['projects']['Row']
type ProjectInsert = Database['public']['Tables']['projects']['Insert']
type AssetRow = Database['public']['Tables']['assets']['Row']
type AssetInsert = Database['public']['Tables']['assets']['Insert']
type RenderRow = Database['public']['Tables']['renders']['Row']
type RenderInsert = Database['public']['Tables']['renders']['Insert']
type SubscriptionRow = Database['public']['Tables']['subscriptions']['Row']
type SubscriptionInsert = Database['public']['Tables']['subscriptions']['Insert']

function asSourceProfile(value: Json | null): SourceProfile | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  return value as unknown as SourceProfile
}

export function mapProjectRowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    workspaceId: row.workspace_id,
    createdBy: row.created_by ?? undefined,
    title: row.title,
    status: row.status as Project['status'],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    thumbnailUrl: row.thumbnail_url ?? undefined,
    previewKind: (row.preview_kind as Project['previewKind'] | null) ?? undefined,
    sourceAssetId: row.source_asset_id ?? undefined,
    sourceProfile: asSourceProfile(row.source_profile),
  }
}

export function mapAssetRowToAssetItem(row: AssetRow): AssetItem {
  return {
    id: row.id,
    workspaceId: row.workspace_id,
    projectId: row.project_id ?? undefined,
    createdBy: row.created_by ?? undefined,
    kind: row.kind as AssetKind,
    name: row.name,
    createdAt: row.created_at,
    url: row.public_url ?? undefined,
    sizeBytes: row.size_bytes ?? undefined,
    tags:
      row.metadata && typeof row.metadata === 'object' && !Array.isArray(row.metadata) && Array.isArray(row.metadata.tags)
        ? row.metadata.tags.filter((value): value is string => typeof value === 'string')
        : undefined,
  }
}

export async function listWorkspaceProjects(
  supabase: TypedSupabaseClient,
  workspaceId: string,
  options?: { limit?: number },
) {
  let query = supabase
    .from('projects')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('updated_at', { ascending: false })

  if (options?.limit) {
    query = query.limit(options.limit)
  }

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return (data ?? []).map(mapProjectRowToProject)
}

export async function getWorkspaceProject(
  supabase: TypedSupabaseClient,
  workspaceId: string,
  projectId: string,
) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('workspace_id', workspaceId)
    .eq('id', projectId)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data ? mapProjectRowToProject(data) : null
}

export async function upsertWorkspaceProject(supabase: TypedSupabaseClient, values: ProjectInsert) {
  const { data, error } = await supabase
    .from('projects')
    .upsert(values, { onConflict: 'id' })
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  return mapProjectRowToProject(data)
}

export async function listWorkspaceAssets(
  supabase: TypedSupabaseClient,
  workspaceId: string,
  options?: { limit?: number },
) {
  let query = supabase
    .from('assets')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('created_at', { ascending: false })

  if (options?.limit) {
    query = query.limit(options.limit)
  }

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return (data ?? []).map(mapAssetRowToAssetItem)
}

export async function upsertWorkspaceAsset(supabase: TypedSupabaseClient, values: AssetInsert) {
  const { data, error } = await supabase
    .from('assets')
    .upsert(values, { onConflict: 'id' })
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  return mapAssetRowToAssetItem(data)
}

export async function listWorkspaceRenders(
  supabase: TypedSupabaseClient,
  workspaceId: string,
  options?: { limit?: number },
) {
  let query = supabase
    .from('renders')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('updated_at', { ascending: false })

  if (options?.limit) {
    query = query.limit(options.limit)
  }

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return data ?? []
}

export async function upsertWorkspaceRender(supabase: TypedSupabaseClient, values: RenderInsert) {
  const { data, error } = await supabase
    .from('renders')
    .upsert(values, { onConflict: 'id' })
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function listWorkspaceSocialAccounts(
  supabase: TypedSupabaseClient,
  workspaceId: string,
  options?: { limit?: number },
) {
  let query = supabase
    .from('social_accounts')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('created_at', { ascending: false })

  if (options?.limit) {
    query = query.limit(options.limit)
  }

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return data ?? []
}

export async function listWorkspaceUsageEvents(
  supabase: TypedSupabaseClient,
  workspaceId: string,
  options?: { limit?: number },
) {
  let query = supabase
    .from('usage_events')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('created_at', { ascending: false })

  if (options?.limit) {
    query = query.limit(options.limit)
  }

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return data ?? []
}

export async function getWorkspaceSubscription(supabase: TypedSupabaseClient, workspaceId: string) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
}

export async function upsertWorkspaceSubscription(
  supabase: TypedSupabaseClient,
  values: SubscriptionInsert,
  workspaceId: string,
) {
  const { data: existing, error: existingError } = await supabase
    .from('subscriptions')
    .select('id')
    .eq('workspace_id', workspaceId)
    .eq('provider', values.provider ?? 'stripe')
    .maybeSingle()

  if (existingError) throw new Error(existingError.message)

  const payload = existing ? { ...values, id: existing.id } : values

  const { data, error } = await supabase
    .from('subscriptions')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  return data as SubscriptionRow
}
