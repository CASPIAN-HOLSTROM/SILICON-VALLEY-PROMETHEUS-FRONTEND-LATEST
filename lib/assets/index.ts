import { Clapperboard, Disc3, Film, Type, Shield } from 'lucide-react'
import { AssetItem, AssetKind } from '../types'
import { getMusicShowcaseSeeds } from '../music-catalog'
import { AssetLibrary, LibraryTab, ShowcaseItem, TabConfig } from './interface'

export type { LibraryTab, ShowcaseItem, TabConfig, AssetLibrary }

/**
 * CINEMATIC ASSETS DEEP MODULE
 * 
 * "Repositioning and cataloging items without repainting books."
 */

const TAB_ORDER: LibraryTab[] = ['uploads', 'music', 'broll', 'fonts', 'logos']
const HORMOZI_HERO_IMAGE = '/library/hormozi-hero.png'

const ART_POOL = [
  '/style-previews/dark-cinematic-1.jpg',
  '/style-previews/docs-story-1.jpg',
  '/style-previews/reels-heat-1.webp',
  '/style-previews/reels-heat-2.webp',
  '/style-previews/podcast-1.jpg',
  '/style-previews/iman-1.jpg',
  '/style-previews/iman-2.jpg',
  '/style-previews/red-statue-1.jpg',
]

type FounderArchiveProfile = {
  badge: string
  shots: Array<{
    title: string
    subtitle: string
    runtime: string
    genre: string
    imagePosition?: string
  }>
}

const FOUNDER_ARCHIVE_PROFILES: Record<string, FounderArchiveProfile> = {
  'Alex Hormozi': {
    badge: 'Alex archive',
    shots: [
      { title: 'Offer Breakdowns', subtitle: 'Pricing clinic', runtime: '12 selects', genre: 'Business Strategy', imagePosition: '62% 24%' },
      { title: 'Gym Monologues', subtitle: 'Discipline cuts', runtime: '09 selects', genre: 'Mindset', imagePosition: '54% 26%' },
      { title: 'Acquisition Notes', subtitle: 'Growth excerpts', runtime: '08 selects', genre: 'Scaling', imagePosition: '56% 28%' },
      { title: 'Stage Keynotes', subtitle: 'High-energy moments', runtime: '11 selects', genre: 'Speaking', imagePosition: '58% 22%' },
      { title: 'Operator Advice', subtitle: 'Founder coaching', runtime: '10 selects', genre: 'Operations', imagePosition: '60% 24%' },
      { title: 'Direct Response Vault', subtitle: 'Conversion-driven clips', runtime: '07 selects', genre: 'Marketing', imagePosition: '64% 26%' },
    ],
  },
  'Leila Hormozi': {
    badge: 'Leila archive',
    shots: [
      { title: 'Executive Systems', subtitle: 'Operator notes', runtime: '09 selects', genre: 'Operations', imagePosition: '50% 18%' },
      { title: 'Team Structure', subtitle: 'Scale excerpts', runtime: '08 selects', genre: 'Leadership', imagePosition: '48% 18%' },
      { title: 'Boardroom Answers', subtitle: 'Precision moments', runtime: '10 selects', genre: 'Strategy', imagePosition: '52% 20%' },
      { title: 'Hiring Signals', subtitle: 'Talent clips', runtime: '07 selects', genre: 'People Ops', imagePosition: '50% 22%' },
      { title: 'Execution Sprints', subtitle: 'Tactical sequences', runtime: '11 selects', genre: 'Execution', imagePosition: '54% 18%' },
      { title: 'Scale Discipline', subtitle: 'Operator archive', runtime: '06 selects', genre: 'Growth', imagePosition: '50% 16%' },
    ],
  },
  'Codie Sanchez': {
    badge: 'Codie archive',
    shots: [
      { title: 'Acquisition Angles', subtitle: 'Deal room cuts', runtime: '10 selects', genre: 'Finance', imagePosition: '50% 20%' },
      { title: 'Cashflow Cases', subtitle: 'Ownership stories', runtime: '08 selects', genre: 'Business', imagePosition: '48% 18%' },
      { title: 'Contrarian Notes', subtitle: 'Sharp opinion reels', runtime: '07 selects', genre: 'Commentary', imagePosition: '52% 16%' },
      { title: 'Buyer Briefings', subtitle: 'Micro-private-equity', runtime: '11 selects', genre: 'Investing', imagePosition: '50% 22%' },
      { title: 'Operator Wealth', subtitle: 'Asset insights', runtime: '06 selects', genre: 'Wealth', imagePosition: '54% 18%' },
      { title: 'Ownership Thesis', subtitle: 'Portfolio moments', runtime: '09 selects', genre: 'Strategy', imagePosition: '50% 18%' },
    ],
  },
  'Dean Graziosi': {
    badge: 'Dean archive',
    shots: [
      { title: 'Mindset Drives', subtitle: 'Motivation vault', runtime: '12 selects', genre: 'Mindset', imagePosition: '50% 20%' },
      { title: 'Stage Persuasion', subtitle: 'Audience moments', runtime: '09 selects', genre: 'Speaking', imagePosition: '50% 18%' },
      { title: 'Life Reframes', subtitle: 'Perspective clips', runtime: '07 selects', genre: 'Coaching', imagePosition: '52% 20%' },
      { title: 'Energy Peaks', subtitle: 'High-emotion sequences', runtime: '10 selects', genre: 'Motivation', imagePosition: '48% 18%' },
      { title: 'Teaching Cadence', subtitle: 'Longform sections', runtime: '08 selects', genre: 'Education', imagePosition: '50% 22%' },
      { title: 'Launch Confidence', subtitle: 'Belief-building cuts', runtime: '06 selects', genre: 'Sales', imagePosition: '54% 18%' },
    ],
  },
  'Dan Martell': {
    badge: 'Dan archive',
    shots: [
      { title: 'SaaS Mentoring', subtitle: 'Growth coaching', runtime: '10 selects', genre: 'SaaS', imagePosition: '50% 20%' },
      { title: 'Founder Playbooks', subtitle: 'Execution notes', runtime: '08 selects', genre: 'Scaling', imagePosition: '52% 18%' },
      { title: 'Systems To Exit', subtitle: 'Freedom-focused clips', runtime: '07 selects', genre: 'Operations', imagePosition: '50% 16%' },
      { title: 'Boardroom Focus', subtitle: 'Tactical answers', runtime: '11 selects', genre: 'Leadership', imagePosition: '48% 20%' },
      { title: 'Efficiency Stack', subtitle: 'Operator breakdowns', runtime: '09 selects', genre: 'Productivity', imagePosition: '50% 18%' },
      { title: 'Capital Growth', subtitle: 'Scale architecture', runtime: '06 selects', genre: 'Business', imagePosition: '54% 18%' },
    ],
  },
  'Iman Gadzhi': {
    badge: 'Iman archive',
    shots: [
      { title: 'Luxury Authority', subtitle: 'Premium framing', runtime: '09 selects', genre: 'Brand', imagePosition: '50% 20%' },
      { title: 'Agency Signals', subtitle: 'Operator clips', runtime: '10 selects', genre: 'Agency', imagePosition: '50% 18%' },
      { title: 'Direct-To-Camera', subtitle: 'Close authority', runtime: '08 selects', genre: 'Speaking', imagePosition: '52% 18%' },
      { title: 'High-Taste Motion', subtitle: 'Visual identity moments', runtime: '07 selects', genre: 'Aesthetic', imagePosition: '48% 16%' },
      { title: 'Client Growth', subtitle: 'Business segments', runtime: '11 selects', genre: 'Marketing', imagePosition: '50% 20%' },
      { title: 'Founder Luxury', subtitle: 'Lifestyle archive', runtime: '06 selects', genre: 'Lifestyle', imagePosition: '54% 18%' },
    ],
  },
  'Ray Dalio': {
    badge: 'Ray archive',
    shots: [
      { title: 'Principles Ledger', subtitle: 'Foundational clips', runtime: '12 selects', genre: 'Principles', imagePosition: '50% 16%' },
      { title: 'Macro Outlooks', subtitle: 'Market essays', runtime: '09 selects', genre: 'Macro', imagePosition: '52% 16%' },
      { title: 'Economic Cycles', subtitle: 'Bridgewater moments', runtime: '08 selects', genre: 'Investing', imagePosition: '48% 16%' },
      { title: 'Calm Conviction', subtitle: 'Longform thinking', runtime: '07 selects', genre: 'Commentary', imagePosition: '50% 14%' },
      { title: 'Risk Frameworks', subtitle: 'Decision heuristics', runtime: '10 selects', genre: 'Strategy', imagePosition: '54% 16%' },
      { title: 'Wealth Architecture', subtitle: 'Portfolio notes', runtime: '06 selects', genre: 'Finance', imagePosition: '50% 18%' },
    ],
  },
}

const TAB_CONFIG: Record<LibraryTab, any> = {
  uploads: {
    label: 'Movies',
    accent: '#ff4d3f',
    eyebrow: 'Featured founder archive',
    prompt: 'Founder-led hero reels and premium selects',
    supporting: 'A sharper on-demand library frame with a single dominant hero and clean poster browsing.',
    metricLabel: 'Live archive',
    icon: Clapperboard,
    seeds: [
      {
        title: 'Alex Hormozi',
        subtitle: 'Founder archive',
        description: 'Cinematic portraits, premium interview selects, and founder-led moments staged like a flagship release.',
        year: '2026',
        runtime: '2.03h',
        genre: 'Business, Strategy',
        badge: 'Featured',
        image: HORMOZI_HERO_IMAGE,
        imagePosition: '62% 32%',
      },
      {
        title: 'Leila Hormozi',
        subtitle: 'Operator archive',
        description: 'Boardroom-ready founder footage framed around execution, scale, and sharper operating insight.',
        year: '2026',
        runtime: '1.46h',
        genre: 'Operations, Growth',
        badge: 'Featured',
        image: '/library/people/leila-hormozi.png',
        imagePosition: '50% 16%',
      },
      {
        title: 'Codie Sanchez',
        subtitle: 'Acquisition archive',
        description: 'Cashflow-first founder selections tuned for ownership stories, deal breakdowns, and bold cuts.',
        year: '2026',
        runtime: '1.18h',
        genre: 'Business, Finance',
        badge: 'Featured',
        image: '/library/people/codie-sanchez.png',
        imagePosition: '50% 18%',
      },
      {
        title: 'Dean Graziosi',
        subtitle: 'Mindset archive',
        description: 'Face-led closeups and premium talk moments staged for motivational, longform, and launch edits.',
        year: '2026',
        runtime: '1.32h',
        genre: 'Mindset, Education',
        badge: 'Featured',
        image: '/library/people/dean-graziosi.png',
        imagePosition: '50% 18%',
      },
      {
        title: 'Dan Martell',
        subtitle: 'SaaS archive',
        description: 'Founder-led software storytelling with cleaner posture, sharper light, and premium teaching frames.',
        year: '2026',
        runtime: '1.24h',
        genre: 'SaaS, Scaling',
        badge: 'Featured',
        image: '/library/people/dan-martell.png',
        imagePosition: '50% 18%',
      },
      {
        title: 'Iman Gadzhi',
        subtitle: 'Agency archive',
        description: 'Luxury-lit founder visuals with direct-to-camera energy built for premium agency storytelling.',
        year: '2026',
        runtime: '1.09h',
        genre: 'Agency, Marketing',
        badge: 'Featured',
        image: '/library/people/iman-gadzhi.png',
        imagePosition: '50% 18%',
      },
      {
        title: 'Ray Dalio',
        subtitle: 'Macro archive',
        description: 'High-trust portrait moments for finance-heavy stories, principle breakdowns, and market essays.',
        year: '2026',
        runtime: '1.41h',
        genre: 'Macro, Investing',
        badge: 'Featured',
        image: '/library/people/ray-dalio.png',
        imagePosition: '50% 16%',
      },
    ],
  },
  music: {
    label: 'Music',
    accent: '#ff8b4f',
    eyebrow: 'Cue stacks',
    prompt: 'Score stems and rhythm beds ready to drop in',
    supporting: 'Music becomes its own display wall here, with every cue treated like a featured release instead of a buried folder.',
    metricLabel: 'Signal cues',
    icon: Disc3,
    seeds: getMusicShowcaseSeeds(),
  },
  broll: {
    label: 'B-roll',
    accent: '#f2c35b',
    eyebrow: 'Scene layers',
    prompt: 'Atmosphere, texture, and cinematic inserts',
    supporting: 'The B-roll shelf leans into mood and space, helping visual inserts feel collectible and easy to scan.',
    metricLabel: 'Texture rack',
    icon: Film,
    seeds: [
      {
        title: 'Field Notes',
        subtitle: 'Wide inserts',
        description: 'Environmental shots curated for polished editor timelines.',
        year: '2026',
        runtime: '17 clips',
        genre: 'Documentary',
        badge: 'B-roll',
      },
      {
        title: 'Quiet Rooms',
        subtitle: 'Interior pack',
        description: 'Soft natural light and restrained motion for premium atmosphere.',
        year: '2025',
        runtime: '08 clips',
        genre: 'Lifestyle',
        badge: 'B-roll',
      },
      {
        title: 'Metro Echo',
        subtitle: 'City texture',
        description: 'Dense urban inserts with strong rhythm and depth.',
        year: '2026',
        runtime: '13 clips',
        genre: 'Urban',
        badge: 'B-roll',
      },
      {
        title: 'Runway Smoke',
        subtitle: 'Luxury motion',
        description: 'High-fashion movement and abstract details for upscale cuts.',
        year: '2026',
        runtime: '05 clips',
        genre: 'Fashion',
        badge: 'B-roll',
      },
      {
        title: 'Close Orbit',
        subtitle: 'Macro reel',
        description: 'Product and tactile inserts with a premium cinematic edge.',
        year: '2025',
        runtime: '10 clips',
        genre: 'Macro',
        badge: 'B-roll',
      },
      {
        title: 'Dawn Layer',
        subtitle: 'Landscape reel',
        description: 'Openers and transitions that give edits breathing room.',
        year: '2026',
        runtime: '11 clips',
        genre: 'Travel',
        badge: 'B-roll',
      },
    ],
  },
  fonts: {
    label: 'Fonts',
    accent: '#8bb7ff',
    eyebrow: 'Type kits',
    prompt: 'Title systems, credit styles, and trailer locks',
    supporting: 'Font packs are staged like featured collections so type choices feel editorial and intentional instead of purely technical.',
    metricLabel: 'Typeface deck',
    icon: Type,
    seeds: [
      {
        title: 'Monarch',
        subtitle: 'Editorial serif',
        description: 'Cinematic title family built for prestige intros and hero cards.',
        year: '2026',
        runtime: '14 weights',
        genre: 'Serif',
        badge: 'Fonts',
      },
      {
        title: 'Current Mono',
        subtitle: 'Utility system',
        description: 'Structured monospaced kit for dashboards and motion labels.',
        year: '2025',
        runtime: '08 styles',
        genre: 'Mono',
        badge: 'Fonts',
      },
      {
        title: 'After Noir',
        subtitle: 'Trailer lockup',
        description: 'High-contrast display family for bold reveal moments.',
        year: '2026',
        runtime: '06 styles',
        genre: 'Display',
        badge: 'Fonts',
      },
      {
        title: 'Signal Serif',
        subtitle: 'Founder kit',
        description: 'Refined modern serif tuned for clean premium storytelling.',
        year: '2025',
        runtime: '10 weights',
        genre: 'Serif',
        badge: 'Fonts',
      },
      {
        title: 'Arc Label',
        subtitle: 'Caps system',
        description: 'Compact uppercase family for rails, badges, and metadata.',
        year: '2026',
        runtime: '09 styles',
        genre: 'Display',
        badge: 'Fonts',
      },
      {
        title: 'Slate Text',
        subtitle: 'Longform companion',
        description: 'Readable workhorse companion for scripts and subtitles.',
        year: '2026',
        runtime: '12 weights',
        genre: 'Text',
        badge: 'Fonts',
      },
    ],
  },
  logos: {
    label: 'Logos',
    accent: '#7fc37e',
    eyebrow: 'Brand marks',
    prompt: 'Marks, lockups, and polished brand assets',
    supporting: 'Logo kits sit inside the same cinematic architecture so brand materials feel elevated enough for client review.',
    metricLabel: 'Brand vault',
    icon: Shield,
    seeds: [
      {
        title: 'Northline',
        subtitle: 'Primary lockup',
        description: 'Refined logo presentation with room for system marks and alternates.',
        year: '2026',
        runtime: '09 marks',
        genre: 'Identity',
        badge: 'Logos',
      },
      {
        title: 'Orbit Seal',
        subtitle: 'Badge family',
        description: 'Roundels and stamps built for products, social cards, and covers.',
        year: '2025',
        runtime: '07 marks',
        genre: 'Badge',
        badge: 'Logos',
      },
      {
        title: 'Signal Crest',
        subtitle: 'Premium mark',
        description: 'Hero emblem treatment with stronger contrast and depth.',
        year: '2026',
        runtime: '05 marks',
        genre: 'Luxury',
        badge: 'Logos',
      },
      {
        title: 'Dusk Icon',
        subtitle: 'Compact icon',
        description: 'Small-format symbol work ready for UI, apps, and motion cards.',
        year: '2025',
        runtime: '11 assets',
        genre: 'Icon',
        badge: 'Logos',
      },
      {
        title: 'Studio Grid',
        subtitle: 'System pack',
        description: 'Flexible lockups for different placements and screen ratios.',
        year: '2026',
        runtime: '13 marks',
        genre: 'System',
        badge: 'Logos',
      },
      {
        title: 'Anchor Mark',
        subtitle: 'Wordmark set',
        description: 'Balanced wordmark family for campaign, site, and social use.',
        year: '2026',
        runtime: '08 variants',
        genre: 'Wordmark',
        badge: 'Logos',
      },
    ],
  },
}

export class CinematicAssetLibrary implements AssetLibrary {
  getShowcaseItems(tab: LibraryTab, localAssets: AssetItem[]): ShowcaseItem[] {
    const config = TAB_CONFIG[tab]
    const filteredLocal = localAssets.filter((asset) => this.tabFromKind(asset.kind) === tab)

    const localItems = filteredLocal.map((asset) => {
      const hash = this.hashValue(asset.name)
      return {
        id: asset.id,
        title: this.formatTitle(asset.name),
        subtitle: 'Local import',
        description: asset.tags?.join(', ') || `${this.formatTitle(asset.name)} is staged inside the ${config.label.toLowerCase()} library.`,
        year: String(new Date(asset.createdAt).getFullYear() || 2026),
        runtime: this.runtimeLabelForAsset(tab, asset),
        genre: config.label,
        badge: 'Local file',
        rating: 8 + ((hash % 10) / 10),
        image: asset.url && this.isRenderableAssetUrl(asset.url) ? asset.url : ART_POOL[hash % ART_POOL.length],
        imagePosition: 'center',
        accent: [config.accent, '#c4547b', '#6a57c9', '#9b7eff', '#d9a56e'][hash % 5],
        metaLine: `${this.formatBytes(asset.sizeBytes)} | Added ${this.formatDate(asset.createdAt)}`,
        isLocal: true,
      } satisfies ShowcaseItem
    })

    const curatedItems = config.seeds.map((seed: any, index: number) => ({
      id: `${tab}_${index}`,
      title: seed.title,
      subtitle: seed.subtitle,
      description: seed.description,
      year: seed.year,
      runtime: seed.runtime,
      genre: seed.genre,
      badge: seed.badge,
      rating: tab === 'uploads' && index === 0 ? 9.1 : 7.6 + ((index % 4) * 0.4),
      image: seed.image ?? (tab === 'uploads' && index === 0 ? HORMOZI_HERO_IMAGE : ART_POOL[(index + this.hashValue(seed.title) + this.hashValue(config.label)) % ART_POOL.length]),
      imagePosition: seed.imagePosition,
      accent: [config.accent, '#c4547b', '#6a57c9', '#9b7eff', '#d9a56e'][index % 5],
      metaLine: `${seed.subtitle} | Curated shelf`,
      isLocal: false,
    }))

    return [...curatedItems, ...localItems].slice(0, 8)
  }

  getStackItems(tab: LibraryTab, active: ShowcaseItem, showcaseItems: ShowcaseItem[]): ShowcaseItem[] {
    if (tab !== 'uploads') {
      return [active, ...showcaseItems.filter((item) => item.id !== active.id)].slice(0, 6)
    }

    const profile = FOUNDER_ARCHIVE_PROFILES[active.title]
    if (!profile) {
      return [active, ...showcaseItems.filter((item) => item.id !== active.id)].slice(0, 6)
    }

    return profile.shots.map((shot, index) => ({
      id: `${active.id}_archive_${index}`,
      parentId: active.id,
      title: shot.title,
      subtitle: shot.subtitle,
      description: `${active.title} archive clip tuned for ${shot.genre.toLowerCase()} storytelling.`,
      year: active.year,
      runtime: shot.runtime,
      genre: shot.genre,
      badge: profile.badge,
      rating: Math.max(7.8, active.rating - 0.35 + index * 0.06),
      image: active.image,
      imagePosition: shot.imagePosition ?? active.imagePosition,
      accent: active.accent,
      metaLine: `${profile.badge} | ${shot.subtitle}`,
      isLocal: false,
    }))
  }

  getTabConfig(tab: LibraryTab): TabConfig {
    return TAB_CONFIG[tab]
  }

  getAssetCounts(assets: AssetItem[]): Record<LibraryTab, number> {
    const counts: Record<LibraryTab, number> = { uploads: 0, music: 0, broll: 0, fonts: 0, logos: 0 }
    for (const asset of assets) {
      counts[this.tabFromKind(asset.kind)] += 1
    }
    return counts
  }

  private tabFromKind(kind: AssetKind): LibraryTab {
    if (kind === 'upload') return 'uploads'
    if (kind === 'music') return 'music'
    if (kind === 'broll') return 'broll'
    if (kind === 'font') return 'fonts'
    return 'logos'
  }

  private hashValue(value: string) {
    return value.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)
  }

  private formatTitle(name: string) {
    return name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim()
  }

  private runtimeLabelForAsset(tab: LibraryTab, asset: AssetItem) {
    if (tab === 'uploads' || tab === 'broll') return this.formatBytes(asset.sizeBytes)
    return asset.tags?.[0] || 'Asset'
  }

  private formatBytes(bytes?: number) {
    if (!bytes) return 'Local'
    const units = ['B', 'KB', 'MB', 'GB']
    let size = bytes
    let unitIndex = 0
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024
      unitIndex++
    }
    return `${size.toFixed(1)} ${units[unitIndex]}`
  }

  private formatDate(value?: string) {
    if (!value) return 'Just now'
    return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(value))
  }

  private isRenderableAssetUrl(url: string) {
    return url.startsWith('blob:') || url.startsWith('data:') || url.startsWith('/') || /^https?:\/\//.test(url)
  }
}

export const assetLibrary = new CinematicAssetLibrary()
