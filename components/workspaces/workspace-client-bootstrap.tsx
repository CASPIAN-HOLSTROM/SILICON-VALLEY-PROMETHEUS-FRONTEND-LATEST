'use client'

import * as React from 'react'

import { writeActiveWorkspaceId } from '@/lib/workspaces/browser'

export function WorkspaceClientBootstrap() {
  React.useEffect(() => {
    let cancelled = false

    void (async () => {
      try {
        const response = await fetch('/api/workspaces/active', { cache: 'no-store' })
        if (!response.ok) return

        const payload = (await response.json().catch(() => null)) as
          | { currentWorkspace?: { id?: string | null } | null }
          | null

        if (cancelled) return
        writeActiveWorkspaceId(payload?.currentWorkspace?.id?.trim() || null)
      } catch {
        // Ignore bootstrap failures. Server-side membership checks remain authoritative.
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  return null
}
