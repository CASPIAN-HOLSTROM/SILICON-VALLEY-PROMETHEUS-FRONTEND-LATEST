'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'

import { writeActiveWorkspaceId } from '@/lib/workspaces/browser'
import { cn } from '@/lib/utils'

type WorkspaceOption = {
  workspaceId: string
  role: 'owner' | 'admin' | 'editor' | 'viewer'
  workspace: {
    id: string
    name: string
  }
}

type WorkspaceSelectorResponse = {
  currentWorkspace?: { id: string; name: string } | null
  currentRole?: 'owner' | 'admin' | 'editor' | 'viewer'
  memberships?: WorkspaceOption[]
}

export function WorkspaceSelector({
  className,
  compact = false,
}: {
  className?: string
  compact?: boolean
}) {
  const router = useRouter()
  const [state, setState] = React.useState<WorkspaceSelectorResponse | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [switching, setSwitching] = React.useState(false)

  React.useEffect(() => {
    let cancelled = false

    void (async () => {
      try {
        const response = await fetch('/api/workspaces/active', { cache: 'no-store' })
        const payload = (await response.json().catch(() => null)) as WorkspaceSelectorResponse | null
        if (cancelled || !response.ok) return
        setState(payload)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const memberships = state?.memberships ?? []
  const activeWorkspaceId = state?.currentWorkspace?.id ?? ''

  if (!loading && memberships.length <= 1) {
    return null
  }

  return (
    <div className={cn('flex items-center gap-3', className)}>
      {!compact ? (
        <div className="min-w-0">
          <div className="text-[11px] uppercase tracking-[0.22em] text-white/42">Active workspace</div>
          <div className="truncate text-sm text-white/72">
            {state?.currentWorkspace?.name ?? (loading ? 'Loading...' : 'Workspace')}
          </div>
        </div>
      ) : null}

      <select
        value={activeWorkspaceId}
        disabled={loading || switching}
        onChange={async (event) => {
          const nextWorkspaceId = event.target.value
          if (!nextWorkspaceId || nextWorkspaceId === activeWorkspaceId) return

          setSwitching(true)
          try {
            const response = await fetch('/api/workspaces/active', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ workspaceId: nextWorkspaceId }),
            })

            const payload = (await response.json().catch(() => null)) as WorkspaceSelectorResponse | null
            if (!response.ok) {
              throw new Error('Unable to switch workspaces.')
            }

            writeActiveWorkspaceId(payload?.currentWorkspace?.id ?? nextWorkspaceId)
            setState(payload)
            router.refresh()
          } catch {
            setSwitching(false)
            return
          }

          setSwitching(false)
        }}
        className="h-10 min-w-[220px] rounded-xl border border-white/14 bg-white/[0.06] px-3 text-sm text-white outline-none transition focus:border-white/28"
      >
        {loading ? <option value="">Loading workspaces...</option> : null}
        {memberships.map((membership) => (
          <option key={membership.workspaceId} value={membership.workspaceId} className="bg-[#0b0b10] text-white">
            {membership.workspace.name} ({membership.role})
          </option>
        ))}
      </select>
    </div>
  )
}
