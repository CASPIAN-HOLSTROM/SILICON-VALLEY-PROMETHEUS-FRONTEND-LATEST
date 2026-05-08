import 'server-only'

import { cookies } from 'next/headers'
import type { SupabaseClient } from '@supabase/supabase-js'

import type { Database, WorkspaceRole } from '@/lib/supabase/database'
import {
  ACTIVE_WORKSPACE_COOKIE,
  ACTIVE_WORKSPACE_HEADER,
  WORKSPACE_QUERY_PARAM,
} from '@/lib/workspaces/constants'

export type WorkspaceSummary = Database['public']['Tables']['workspaces']['Row']

export type WorkspaceMembershipSummary = {
  workspaceId: string
  role: WorkspaceRole
  workspace: WorkspaceSummary
}

export type ActiveWorkspaceContext = {
  currentWorkspace: WorkspaceSummary
  currentRole: WorkspaceRole
  memberships: WorkspaceMembershipSummary[]
  profile: Database['public']['Tables']['profiles']['Row'] | null
}

type TypedSupabaseClient = SupabaseClient<Database>

function readTrimmed(value: string | null | undefined) {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

async function readWorkspaceIdFromCookie() {
  const jar = await cookies()
  return readTrimmed(jar.get(ACTIVE_WORKSPACE_COOKIE)?.value)
}

export async function persistActiveWorkspaceCookie(workspaceId: string) {
  const jar = await cookies()
  jar.set(ACTIVE_WORKSPACE_COOKIE, workspaceId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  })
}

export async function extractRequestedWorkspaceId(request?: Request, explicitWorkspaceId?: string | null) {
  if (explicitWorkspaceId) return readTrimmed(explicitWorkspaceId)

  if (request) {
    const url = new URL(request.url)
    const fromQuery = readTrimmed(url.searchParams.get(WORKSPACE_QUERY_PARAM))
    if (fromQuery) return fromQuery

    const fromHeader = readTrimmed(request.headers.get(ACTIVE_WORKSPACE_HEADER))
    if (fromHeader) return fromHeader
  }

  return await readWorkspaceIdFromCookie()
}

export async function listWorkspaceMemberships(supabase: TypedSupabaseClient, userId: string) {
  const { data: membershipRows, error: membershipError } = await supabase
    .from('workspace_members')
    .select('workspace_id, role, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: true })

  if (membershipError) {
    throw new Error(membershipError.message)
  }

  const workspaceIds = [...new Set((membershipRows ?? []).map((row) => row.workspace_id))]
  if (workspaceIds.length === 0) {
    return [] as WorkspaceMembershipSummary[]
  }

  const { data: workspaceRows, error: workspaceError } = await supabase
    .from('workspaces')
    .select('*')
    .in('id', workspaceIds)

  if (workspaceError) {
    throw new Error(workspaceError.message)
  }

  const workspaceById = new Map((workspaceRows ?? []).map((workspace) => [workspace.id, workspace]))

  return (membershipRows ?? [])
    .map((membership) => {
      const workspace = workspaceById.get(membership.workspace_id)
      if (!workspace) return null

      return {
        workspaceId: membership.workspace_id,
        role: membership.role,
        workspace,
      } satisfies WorkspaceMembershipSummary
    })
    .filter((entry): entry is WorkspaceMembershipSummary => Boolean(entry))
}

export async function resolveActiveWorkspaceContext(params: {
  supabase: TypedSupabaseClient
  userId: string
  request?: Request
  workspaceId?: string | null
}) {
  const { supabase, userId, request, workspaceId } = params
  const [memberships, profileResult] = await Promise.all([
    listWorkspaceMemberships(supabase, userId),
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
  ])

  if (profileResult.error) {
    throw new Error(profileResult.error.message)
  }

  if (memberships.length === 0) {
    throw new Error('No workspace membership was found for this user.')
  }

  const requestedWorkspaceId = await extractRequestedWorkspaceId(request, workspaceId)
  const profile = profileResult.data

  let activeMembership =
    memberships.find((membership) => membership.workspaceId === requestedWorkspaceId) ??
    memberships.find((membership) => membership.workspaceId === profile?.default_workspace_id) ??
    memberships[0]

  if (!activeMembership) {
    throw new Error('Unable to resolve an active workspace.')
  }

  await persistActiveWorkspaceCookie(activeMembership.workspaceId)

  return {
    currentWorkspace: activeMembership.workspace,
    currentRole: activeMembership.role,
    memberships,
    profile,
  } satisfies ActiveWorkspaceContext
}
