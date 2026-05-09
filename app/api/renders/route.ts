import { NextResponse } from 'next/server'

import { requireWorkspaceContext } from '@/lib/workspaces/api'
import { buildWorkspaceRenderStorageKey } from '@/lib/workspaces/storage-keys'
import {
  listWorkspaceRenders,
  upsertWorkspaceRender,
} from '@/lib/workspaces/queries'

type RenderPayload = {
  id?: string
  projectId?: string | null
  status?: string
  outputKind?: string | null
  mimeType?: string | null
  publicUrl?: string | null
  fileSizeBytes?: number | null
  storageProvider?: string | null
  storageKey?: string | null
  metadata?: Record<string, unknown>
}

export async function GET(request: Request) {
  try {
    const { supabase, context } = await requireWorkspaceContext(request, 'workspace:read')
    const renders = await listWorkspaceRenders(supabase, context.currentWorkspace.id, { limit: 100 })

    return NextResponse.json({
      workspace: context.currentWorkspace,
      role: context.currentRole,
      renders,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load renders.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}

export async function POST(request: Request) {
  try {
    const { supabase, user, context } = await requireWorkspaceContext(request, 'renders:write')
    const body = (await request.json().catch(() => null)) as RenderPayload | null

    if (!body?.projectId?.trim()) {
      return NextResponse.json({ error: 'Render projectId is required.' }, { status: 400 })
    }

    const renderId = body?.id?.trim() || crypto.randomUUID()
    const render = await upsertWorkspaceRender(supabase, {
      id: renderId,
      workspace_id: context.currentWorkspace.id,
      project_id: body.projectId,
      created_by: user.id,
      status: body?.status ?? 'queued',
      output_kind: body?.outputKind ?? null,
      mime_type: body?.mimeType ?? null,
      public_url: body?.publicUrl ?? null,
      file_size_bytes: body?.fileSizeBytes ?? null,
      storage_provider: body?.storageProvider ?? 'local',
      storage_key:
        body?.storageKey ??
        buildWorkspaceRenderStorageKey({
          workspaceId: context.currentWorkspace.id,
          projectId: body.projectId,
          renderId,
        }),
      metadata: (body?.metadata ?? {}) as any,
    })

    return NextResponse.json({ render })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to save the render.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}
