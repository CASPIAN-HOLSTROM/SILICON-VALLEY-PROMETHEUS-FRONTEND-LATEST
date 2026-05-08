import 'server-only'

import { createClient } from '@/lib/supabase/server'
import type { Database } from '@/lib/supabase/database'
import { resolveActiveWorkspaceContext } from '@/lib/workspaces/active'
import { assertWorkspaceAction, type WorkspaceAction } from '@/lib/workspaces/permissions'

export async function requireWorkspaceContext(request: Request, action: WorkspaceAction) {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    throw new Error('Please sign in before accessing workspace data.')
  }

  const context = await resolveActiveWorkspaceContext({
    supabase,
    userId: user.id,
    request,
  })

  assertWorkspaceAction(context.currentRole, action)

  return {
    supabase,
    user,
    context,
  } as {
    supabase: Awaited<ReturnType<typeof createClient>>
    user: NonNullable<typeof user>
    context: Awaited<ReturnType<typeof resolveActiveWorkspaceContext>>
  }
}

export type WorkspaceScopedClient = Awaited<ReturnType<typeof createClient>>
export type WorkspaceDatabase = Database
