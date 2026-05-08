'use client'

import dynamic from 'next/dynamic'

import { WorkspaceClientBootstrap } from '@/components/workspaces/workspace-client-bootstrap'

const AppToaster = dynamic(() => import('@/components/ui/app-toaster').then((mod) => mod.AppToaster), {
  ssr: false,
})

const CinematicClickRipple = dynamic(
  () => import('@/components/ui/cinematic-click-ripple').then((mod) => mod.CinematicClickRipple),
  {
    ssr: false,
  },
)

export function RootClientEffects() {
  return (
    <>
      <WorkspaceClientBootstrap />
      <CinematicClickRipple />
      <AppToaster />
    </>
  )
}
