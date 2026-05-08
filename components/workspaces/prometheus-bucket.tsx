'use client'

import * as React from 'react'
import { Boxes, Clock3, Database, FolderKanban, HardDriveUpload, Link2, ShieldCheck, Sparkles } from 'lucide-react'

import { WorkspaceSelector } from '@/components/workspaces/workspace-selector'
import { PageHeader } from '@/components/page-header'
import { PrometheusShell } from '@/components/prometheus-shell'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { AssetItem, Project } from '@/lib/types'

type BucketResponse = {
  workspace?: {
    id: string
    name: string
    created_at: string
  }
  role?: 'owner' | 'admin' | 'editor' | 'viewer'
  projects?: Project[]
  assets?: AssetItem[]
  renders?: Array<{
    id: string
    project_id: string | null
    status: string
    output_kind: string | null
    storage_key: string | null
    updated_at: string
  }>
  socialAccounts?: Array<{
    id: string
    provider: string
    handle: string | null
    display_name: string | null
  }>
  subscription?: {
    provider: string
    plan_id: string | null
    status: string
    stripe_subscription_id: string | null
  } | null
  usageEvents?: Array<{
    id: string
    event_type: string
    quantity: number
    created_at: string
  }>
  error?: string
}

function StatCard({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  detail: string
}) {
  return (
    <Card className="border-white/10 bg-white/[0.03]">
      <CardContent className="flex items-start gap-4 p-5">
        <div className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
          <Icon className="size-5 text-white/72" />
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-white/40">{label}</div>
          <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
          <div className="mt-1 text-sm text-white/46">{detail}</div>
        </div>
      </CardContent>
    </Card>
  )
}

export function PrometheusBucket() {
  const [state, setState] = React.useState<BucketResponse | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false

    void (async () => {
      try {
        const response = await fetch('/api/workspace-bucket', { cache: 'no-store' })
        const payload = (await response.json().catch(() => null)) as BucketResponse | null
        if (cancelled) return
        setState(payload)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const projects = state?.projects ?? []
  const assets = state?.assets ?? []
  const renders = state?.renders ?? []
  const socialAccounts = state?.socialAccounts ?? []
  const usageEvents = state?.usageEvents ?? []

  return (
    <PrometheusShell
      header={
        <PageHeader
          title="Prometheus Bucket"
          description="A visual bucket view of the active workspace. Every row shown here is scoped by workspace_id and backed by Supabase policies."
          actions={<WorkspaceSelector compact />}
        />
      }
    >
      <div className="px-6 py-6">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
            <Card className="border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.03)_42%,rgba(7,7,11,0.9)_100%)]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Boxes className="size-5 text-[#95c6ff]" />
                  Workspace isolation shell
                </CardTitle>
                <CardDescription>
                  The active tenant boundary for projects, uploads, renders, billing, and connected accounts.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/40">Workspace name</div>
                  <div className="mt-2 text-2xl font-semibold text-white">
                    {loading ? 'Loading...' : state?.workspace?.name ?? 'Unavailable'}
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/40">Workspace ID</div>
                    <div className="mt-2 break-all font-mono text-sm text-white/80">
                      {loading ? 'Loading...' : state?.workspace?.id ?? 'Unavailable'}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/40">Resolved role</div>
                    <div className="mt-2">
                      <Badge className="border-emerald-400/25 bg-emerald-400/10 text-emerald-100">
                        {loading ? 'Loading...' : state?.role ?? 'Unavailable'}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4">
              <StatCard
                icon={FolderKanban}
                label="Projects"
                value={String(projects.length).padStart(2, '0')}
                detail="Only the active workspace's projects are shown."
              />
              <StatCard
                icon={HardDriveUpload}
                label="Assets"
                value={String(assets.length).padStart(2, '0')}
                detail="Uploads and library items stay fenced inside this workspace."
              />
              <StatCard
                icon={Sparkles}
                label="Renders"
                value={String(renders.length).padStart(2, '0')}
                detail="Render metadata is scoped to the same workspace boundary."
              />
            </div>
          </div>

          {state?.error ? (
            <Card className="border-rose-300/30 bg-rose-400/10">
              <CardContent className="p-4 text-sm text-rose-100">{state.error}</CardContent>
            </Card>
          ) : null}

          <div className="grid gap-4 xl:grid-cols-2">
            <Card className="border-white/10 bg-white/[0.03]">
              <CardHeader>
                <CardTitle className="text-white">Workspace projects</CardTitle>
                <CardDescription>Projects scoped to the active workspace only.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {projects.length === 0 ? <div className="text-sm text-white/46">No projects recorded yet.</div> : null}
                {projects.map((project) => (
                  <div key={project.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-white/88">{project.title}</div>
                        <div className="mt-1 break-all font-mono text-[11px] text-white/40">{project.id}</div>
                      </div>
                      <Badge variant="secondary">{project.status}</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-white/[0.03]">
              <CardHeader>
                <CardTitle className="text-white">Workspace assets</CardTitle>
                <CardDescription>Every upload and asset row is tagged with workspace_id.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {assets.length === 0 ? <div className="text-sm text-white/46">No assets recorded yet.</div> : null}
                {assets.map((asset) => (
                  <div key={asset.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-white/88">{asset.name}</div>
                        <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/42">{asset.kind}</div>
                      </div>
                      <div className="text-xs text-white/46">{asset.sizeBytes ? `${asset.sizeBytes} bytes` : 'No size'}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-white/[0.03]">
              <CardHeader>
                <CardTitle className="text-white">Workspace renders</CardTitle>
                <CardDescription>Render rows stay attached to the same workspace and project.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {renders.length === 0 ? <div className="text-sm text-white/46">No render records yet.</div> : null}
                {renders.map((render) => (
                  <div key={render.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-white/88">{render.id}</div>
                        <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/42">
                          {render.output_kind ?? 'render'}
                        </div>
                      </div>
                      <Badge variant="secondary">{render.status}</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-white/[0.03]">
              <CardHeader>
                <CardTitle className="text-white">Connected accounts and billing</CardTitle>
                <CardDescription>Workspace-scoped social accounts and subscription state.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-white/88">
                    <ShieldCheck className="size-4 text-white/60" />
                    Subscription status
                  </div>
                  <div className="mt-2 text-sm text-white/58">
                    {state?.subscription
                      ? `${state.subscription.provider} · ${state.subscription.status} · ${state.subscription.plan_id ?? 'no plan'}`
                      : 'No subscription row yet.'}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-white/88">
                    <Link2 className="size-4 text-white/60" />
                    Social accounts
                  </div>
                  <div className="mt-2 space-y-2">
                    {socialAccounts.length === 0 ? (
                      <div className="text-sm text-white/46">No social accounts connected yet.</div>
                    ) : (
                      socialAccounts.map((account) => (
                        <div key={account.id} className="text-sm text-white/58">
                          {account.provider} · {account.handle ?? account.display_name ?? account.id}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-white/10 bg-white/[0.03]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Database className="size-5 text-white/72" />
                Workspace usage log
              </CardTitle>
              <CardDescription>Recent usage events scoped to the active workspace.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {usageEvents.length === 0 ? <div className="text-sm text-white/46">No usage events recorded yet.</div> : null}
              {usageEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <div className="text-sm font-medium text-white/88">{event.event_type}</div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-white/42">
                      <Clock3 className="size-3" />
                      {new Date(event.created_at).toLocaleString()}
                    </div>
                  </div>
                  <Badge variant="secondary">x{event.quantity}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PrometheusShell>
  )
}
