'use client'

import { ACTIVE_WORKSPACE_STORAGE_KEY } from '@/lib/workspaces/constants'

export function readActiveWorkspaceId() {
  if (typeof window === 'undefined') return null

  const value = window.localStorage.getItem(ACTIVE_WORKSPACE_STORAGE_KEY)?.trim()
  return value ? value : null
}

export function writeActiveWorkspaceId(workspaceId: string | null) {
  if (typeof window === 'undefined') return

  if (!workspaceId) {
    window.localStorage.removeItem(ACTIVE_WORKSPACE_STORAGE_KEY)
    return
  }

  window.localStorage.setItem(ACTIVE_WORKSPACE_STORAGE_KEY, workspaceId)
}
