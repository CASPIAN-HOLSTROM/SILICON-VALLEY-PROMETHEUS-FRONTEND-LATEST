/**
 * DEPRECATED MOCK MODULE
 * 
 * Core project and job management logic has been moved to 'lib/projects'.
 * Use the 'projects' singleton from '@/lib/projects' instead.
 */

export { projects } from '../projects'

// Event for backward compatibility with components listening to window
export const PROJECTS_UPDATED_EVENT = 'prometheus:projects-updated'
