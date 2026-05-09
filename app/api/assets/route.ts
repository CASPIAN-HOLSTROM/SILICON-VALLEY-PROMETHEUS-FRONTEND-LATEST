import { NextResponse } from 'next/server'

import { requireWorkspaceContext } from '@/lib/workspaces/api'
import { buildWorkspaceUploadStorageKey } from '@/lib/workspaces/storage-keys'
import {
  listWorkspaceAssets,
  upsertWorkspaceAsset,
} from '@/lib/workspaces/queries'

type AssetPayload = {
  id?: string
  projectId?: string | null
  kind?: string
  name?: string
  mimeType?: string | null
  sizeBytes?: number | null
  publicUrl?: string | null
  storageProvider?: string | null
  storageKey?: string | null
  metadata?: Record<string, unknown>
}

export async function GET(request: Request) {
  try {
    const { supabase, context } = await requireWorkspaceContext(request, 'workspace:read')
    const assets = await listWorkspaceAssets(supabase, context.currentWorkspace.id, { limit: 100 })

    return NextResponse.json({
      workspace: context.currentWorkspace,
      role: context.currentRole,
      assets,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load assets.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}

export async function POST(request: Request) {
  try {
    const { supabase, user, context } = await requireWorkspaceContext(request, 'assets:write')
    const body = (await request.json().catch(() => null)) as AssetPayload | null
    const name = body?.name?.trim()
    const kind = body?.kind?.trim()

    if (!name || !kind) {
      return NextResponse.json({ error: 'Asset name and kind are required.' }, { status: 400 })
    }

    const assetId = body?.id?.trim() || crypto.randomUUID()
    const asset = await upsertWorkspaceAsset(supabase, {
      id: assetId,
      workspace_id: context.currentWorkspace.id,
      project_id: body?.projectId ?? null,
      created_by: user.id,
      kind,
      name,
      mime_type: body?.mimeType ?? null,
      size_bytes: body?.sizeBytes ?? null,
      public_url: body?.publicUrl ?? null,
      storage_provider: body?.storageProvider ?? 'browser-local',
      storage_key:
        body?.storageKey ??
        buildWorkspaceUploadStorageKey({
          workspaceId: context.currentWorkspace.id,
          projectId: body?.projectId ?? null,
          assetId,
        }),
      metadata: (body?.metadata ?? {}) as any,
    })

    return NextResponse.json({ asset })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to save the asset.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}
