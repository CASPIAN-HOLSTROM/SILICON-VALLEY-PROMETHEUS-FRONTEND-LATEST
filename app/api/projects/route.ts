import { NextResponse } from 'next/server'

import { requireWorkspaceContext } from '@/lib/workspaces/api'
import {
  listWorkspaceProjects,
  upsertWorkspaceProject,
} from '@/lib/workspaces/queries'

type ProjectPayload = {
  id?: string
  title?: string
  status?: string
  thumbnailUrl?: string | null
  previewKind?: 'video' | 'image' | null
  sourceAssetId?: string | null
  sourceProfile?: unknown
  metadata?: Record<string, unknown>
}

function readLimit(request: Request) {
  const url = new URL(request.url)
  const rawValue = Number.parseInt(url.searchParams.get('limit') ?? '', 10)
  if (!Number.isFinite(rawValue) || rawValue <= 0) return undefined
  return Math.min(rawValue, 50)
}

export async function GET(request: Request) {
  try {
    const { supabase, context } = await requireWorkspaceContext(request, 'workspace:read')
    const projects = await listWorkspaceProjects(supabase, context.currentWorkspace.id, {
      limit: readLimit(request),
    })

    return NextResponse.json({
      workspace: context.currentWorkspace,
      role: context.currentRole,
      projects,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load projects.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}

export async function POST(request: Request) {
  try {
    const { supabase, user, context } = await requireWorkspaceContext(request, 'projects:write')
    const body = (await request.json().catch(() => null)) as ProjectPayload | null
    const title = body?.title?.trim()

    if (!title) {
      return NextResponse.json({ error: 'Project title is required.' }, { status: 400 })
    }

    const project = await upsertWorkspaceProject(supabase, {
      id: body?.id,
      workspace_id: context.currentWorkspace.id,
      created_by: user.id,
      title,
      status: body?.status ?? 'draft',
      thumbnail_url: body?.thumbnailUrl ?? null,
      preview_kind: body?.previewKind ?? null,
      source_asset_id: body?.sourceAssetId ?? null,
      source_profile: ((body?.sourceProfile as Record<string, unknown> | null | undefined) ?? null) as any,
      metadata: (body?.metadata ?? {}) as any,
    })

    return NextResponse.json({ project })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to save the project.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}
