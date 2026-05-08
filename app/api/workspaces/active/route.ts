import { NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase/server'
import { persistActiveWorkspaceCookie, resolveActiveWorkspaceContext } from '@/lib/workspaces/active'

export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()

    if (error || !user) {
      return NextResponse.json({ error: 'Please sign in first.' }, { status: 401 })
    }

    const context = await resolveActiveWorkspaceContext({
      supabase,
      userId: user.id,
      request,
    })

    return NextResponse.json(context)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to resolve the active workspace.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()

    if (error || !user) {
      return NextResponse.json({ error: 'Please sign in first.' }, { status: 401 })
    }

    const body = (await request.json().catch(() => null)) as { workspaceId?: string | null } | null
    const requestedWorkspaceId = body?.workspaceId?.trim() ?? null

    if (!requestedWorkspaceId) {
      return NextResponse.json({ error: 'Missing workspaceId.' }, { status: 400 })
    }

    const context = await resolveActiveWorkspaceContext({
      supabase,
      userId: user.id,
      workspaceId: requestedWorkspaceId,
      request,
    })

    if (context.currentWorkspace.id !== requestedWorkspaceId) {
      return NextResponse.json({ error: 'You do not have access to that workspace.' }, { status: 403 })
    }

    await persistActiveWorkspaceCookie(requestedWorkspaceId)

    return NextResponse.json(context)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to switch the active workspace.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
