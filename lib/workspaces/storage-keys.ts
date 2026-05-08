export function buildWorkspaceUploadStorageKey(params: {
  workspaceId: string
  projectId?: string | null
  assetId: string
}) {
  const projectId = params.projectId ?? 'unassigned'
  return `workspaces/${params.workspaceId}/projects/${projectId}/uploads/${params.assetId}/original`
}

export function buildWorkspaceRenderStorageKey(params: {
  workspaceId: string
  projectId: string
  renderId: string
}) {
  return `workspaces/${params.workspaceId}/projects/${params.projectId}/renders/${params.renderId}/final.mp4`
}
