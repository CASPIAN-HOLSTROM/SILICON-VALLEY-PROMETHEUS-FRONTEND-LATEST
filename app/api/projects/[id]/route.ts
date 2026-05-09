import { NextResponse } from 'next/server'

import { requireWorkspaceContext } from '@/lib/workspaces/api'
import {
  getWorkspaceProject,
  upsertWorkspaceProject,
} from '@/lib/workspaces/queries'

type ProjectUpdatePayload = {
  title?: string
  status?: string
  thumbnailUrl?: string | null
  previewKind?: 'video' | 'image' | null
  sourceAssetId?: string | null
  sourceProfile?: unknown
  metadata?: Record<string, unknown>
}

export async function GET(request: Request, contextValue: { params: Promise<{ id: string }> }) {
  try {
    const { supabase, context } = await requireWorkspaceContext(request, 'workspace:read')
    const params = await contextValue.params
    const project = await getWorkspaceProject(supabase, context.currentWorkspace.id, params.id)

    if (!project) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 })
    }

    return NextResponse.json({ project })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load the project.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}

export async function PATCH(request: Request, contextValue: { params: Promise<{ id: string }> }) {
  try {
    const { supabase, user, context } = await requireWorkspaceContext(request, 'projects:write')
    const params = await contextValue.params
    const existingProject = await getWorkspaceProject(supabase, context.currentWorkspace.id, params.id)

    if (!existingProject) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 })
    }

    const body = (await request.json().catch(() => null)) as ProjectUpdatePayload | null

    const project = await upsertWorkspaceProject(supabase, {
      id: params.id,
      workspace_id: context.currentWorkspace.id,
      created_by: existingProject.createdBy ?? user.id,
      title: body?.title?.trim() || existingProject.title,
      status: body?.status ?? existingProject.status,
      thumbnail_url: body?.thumbnailUrl ?? existingProject.thumbnailUrl ?? null,
      preview_kind: body?.previewKind ?? existingProject.previewKind ?? null,
      source_asset_id: body?.sourceAssetId ?? existingProject.sourceAssetId ?? null,
      source_profile:
        ((body?.sourceProfile as Record<string, unknown> | null | undefined) ??
        (existingProject.sourceProfile as Record<string, unknown> | undefined) ??
        null) as any,
      metadata: (body?.metadata ?? {}) as any,
    })

    return NextResponse.json({ project })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to update the project.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}
