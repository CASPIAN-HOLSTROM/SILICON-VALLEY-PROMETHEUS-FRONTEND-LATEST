import { NextResponse } from 'next/server'

import { requireWorkspaceContext } from '@/lib/workspaces/api'
import {
  getWorkspaceSubscription,
  listWorkspaceAssets,
  listWorkspaceProjects,
  listWorkspaceRenders,
  listWorkspaceSocialAccounts,
  listWorkspaceUsageEvents,
} from '@/lib/workspaces/queries'

export async function GET(request: Request) {
  try {
    const { supabase, context } = await requireWorkspaceContext(request, 'workspace:read')
    const workspaceId = context.currentWorkspace.id

    const [projects, assets, renders, socialAccounts, subscription, usageEvents] = await Promise.all([
      listWorkspaceProjects(supabase, workspaceId, { limit: 24 }),
      listWorkspaceAssets(supabase, workspaceId, { limit: 24 }),
      listWorkspaceRenders(supabase, workspaceId, { limit: 24 }),
      listWorkspaceSocialAccounts(supabase, workspaceId, { limit: 24 }),
      getWorkspaceSubscription(supabase, workspaceId),
      listWorkspaceUsageEvents(supabase, workspaceId, { limit: 24 }),
    ])

    return NextResponse.json({
      workspace: context.currentWorkspace,
      role: context.currentRole,
      memberships: context.memberships,
      profile: context.profile,
      projects,
      assets,
      renders,
      socialAccounts,
      subscription,
      usageEvents,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load the workspace bucket.'
    const status = message.toLowerCase().includes('sign in') ? 401 : 403
    return NextResponse.json({ error: message }, { status })
  }
}
