import { LucideIcon, Clapperboard, Disc3, Film, Type, Shield } from 'lucide-react'
import { AssetItem, AssetKind } from '../types'

/**
 * CINEMATIC ASSETS INTERFACE
 * 
 * This is a DEEP MODULE interface. It hides:
 * - The massive curated seeds and founder profiles.
 * - The complex view-model transformation (ShowcaseItem mapping).
 * - Metadata formatting and utility logic.
 */

export type LibraryTab = 'uploads' | 'music' | 'broll' | 'fonts' | 'logos'

export interface ShowcaseItem {
  id: string
  parentId?: string
  title: string
  subtitle: string
  description: string
  year: string
  runtime: string
  genre: string
  badge: string
  rating: number
  image: string
  imagePosition?: string
  accent: string
  metaLine: string
  isLocal: boolean
}

export interface AssetLibrary {
  /**
   * Retrieves the catalog for a specific tab, merged with local imports.
   */
  getShowcaseItems(tab: LibraryTab, localAssets: AssetItem[]): ShowcaseItem[]

  /**
   * Builds the secondary "stack" (related items or archive shots).
   */
  getStackItems(tab: LibraryTab, active: ShowcaseItem, showcaseItems: ShowcaseItem[]): ShowcaseItem[]

  /**
   * Returns metadata configuration for a tab.
   */
  getTabConfig(tab: LibraryTab): TabConfig

  /**
   * Aggregates asset counts across tabs.
   */
  getAssetCounts(assets: AssetItem[]): Record<LibraryTab, number>
}

export interface TabConfig {
  label: string
  accent: string
  eyebrow: string
  prompt: string
  supporting: string
  metricLabel: string
  icon: LucideIcon
}
