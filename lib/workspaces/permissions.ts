import type { WorkspaceRole } from '@/lib/supabase/database'

export type WorkspaceAction =
  | 'workspace:read'
  | 'workspace:manage'
  | 'members:manage'
  | 'projects:write'
  | 'assets:write'
  | 'renders:write'
  | 'social_accounts:write'
  | 'subscriptions:manage'
  | 'usage_events:write'

const ACTION_ROLE_MATRIX: Record<WorkspaceAction, WorkspaceRole[]> = {
  'workspace:read': ['owner', 'admin', 'editor', 'viewer'],
  'workspace:manage': ['owner', 'admin'],
  'members:manage': ['owner', 'admin'],
  'projects:write': ['owner', 'admin', 'editor'],
  'assets:write': ['owner', 'admin', 'editor'],
  'renders:write': ['owner', 'admin', 'editor'],
  'social_accounts:write': ['owner', 'admin'],
  'subscriptions:manage': ['owner', 'admin'],
  'usage_events:write': ['owner', 'admin', 'editor'],
}

// Security model note:
// UI state can hint what a user should see, but route handlers must still call
// this helper after resolving workspace membership. RLS remains the hard stop.
export function canAccessWorkspaceAction(role: WorkspaceRole, action: WorkspaceAction) {
  return ACTION_ROLE_MATRIX[action].includes(role)
}

export function assertWorkspaceAction(role: WorkspaceRole, action: WorkspaceAction) {
  if (!canAccessWorkspaceAction(role, action)) {
    throw new Error(`Role "${role}" is not allowed to perform "${action}".`)
  }
}
