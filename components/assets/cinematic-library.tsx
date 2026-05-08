'use client'

import * as React from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import {
  Bookmark,
  Check,
  CircleUserRound,
  Clapperboard,
  Disc3,
  Film,
  Play,
  Shield,
  Star,
  Type,
  UploadCloud,
  Search,
  Plus,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { AnimatedTooltip } from '@/components/ui/animated-tooltip'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { AssetItem } from '@/lib/types'
import { assetLibrary, LibraryTab, ShowcaseItem } from '@/lib/assets'

export type CinematicLibraryProps = {
  tab: LibraryTab
  onTabChange: (tab: LibraryTab) => void
  assets: AssetItem[]
  filteredAssets: AssetItem[]
  onUploadClick: () => void
  savedCharacterIds: string[]
  onTogglePreference: (item: ShowcaseItem, tab: LibraryTab) => void
  onActiveItemChange?: (item: ShowcaseItem | null) => void
}

const FOUNDER_STRIP = [
  { id: 1, name: 'Alex Hormozi', designation: 'Offer Architect', image: '/library/people/hormozi.png' },
  { id: 2, name: 'Leila Hormozi', designation: 'Scale Operator', image: '/library/people/leila-hormozi.png' },
  { id: 3, name: 'Codie Sanchez', designation: 'Cash Strategist', image: '/library/people/codie-sanchez.png' },
  { id: 4, name: 'Dean Graziosi', designation: 'Mindset Builder', image: '/library/people/dean-graziosi.png' },
  { id: 5, name: 'Dan Martell', designation: 'SaaS Mentor', image: '/library/people/dan-martell.png' },
  { id: 6, name: 'Iman Gadzhi', designation: 'Agency Strategist', image: '/library/people/iman-gadzhi.png' },
  { id: 7, name: 'Ray Dalio', designation: 'Macro Thinker', image: '/library/people/ray-dalio.png' },
] as const

const TAB_ORDER: LibraryTab[] = ['uploads', 'music', 'broll', 'fonts', 'logos']

export function CinematicLibrary({
  tab,
  onTabChange,
  assets,
  filteredAssets,
  onUploadClick,
  savedCharacterIds,
  onTogglePreference,
  onActiveItemChange,
}: CinematicLibraryProps) {
  const reduceMotion = useReducedMotion() ?? false
  const showcaseItems = React.useMemo(() => assetLibrary.getShowcaseItems(tab, filteredAssets), [filteredAssets, tab])
  const assetCounts = React.useMemo(() => assetLibrary.getAssetCounts(assets), [assets])
  const [activeId, setActiveId] = React.useState<string | null>(showcaseItems[0]?.id ?? null)

  React.useEffect(() => {
    setActiveId(showcaseItems[0]?.id ?? null)
  }, [showcaseItems, tab])

  const active = showcaseItems.find((item) => item.id === activeId) ?? showcaseItems[0]
  const config = assetLibrary.getTabConfig(tab)
  
  const posterItems = React.useMemo(
    () => assetLibrary.getStackItems(tab, active, showcaseItems),
    [active, showcaseItems, tab],
  )
  
  const founderActiveId = React.useMemo(() => {
    const match = FOUNDER_STRIP.find((founder) => founder.name === active.title)
    return match?.id ?? null
  }, [active.title])

  const isActiveSaved = savedCharacterIds.includes(active.id)
  const stackTitle = tab === 'uploads' ? `${active.title} showcase` : `${config.label} showcase`
  
  const reveal = (delay = 0, y = 24) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y, filter: 'blur(12px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  React.useEffect(() => {
    onActiveItemChange?.(active ?? null)
  }, [active, onActiveItemChange])

  if (!active) return null

  return (
    <div className="relative min-h-full overflow-hidden px-3 py-3 md:px-5 md:py-5">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0d0d12_0%,#0a0a0f_32%,#07070b_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(184,60,43,0.14),transparent_26%),radial-gradient(circle_at_82%_14%,rgba(101,40,33,0.18),transparent_20%),radial-gradient(circle_at_50%_88%,rgba(255,102,73,0.08),transparent_32%)]" />
      <div className="relative mx-auto max-w-[1380px]">
        <LayoutGroup id="library-cinema">
          <section className="overflow-hidden rounded-[12px] border border-white/8 bg-[linear-gradient(180deg,rgba(15,15,20,0.9)_0%,rgba(8,8,12,0.96)_100%)] p-3 shadow-[0_42px_100px_-54px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-4 lg:p-5">
            <div className="min-w-0 border border-white/8 bg-[#06070b] shadow-[0_24px_60px_-34px_rgba(0,0,0,0.82)]">
              <div className="relative min-h-[640px] overflow-hidden border-b border-white/10">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={`hero-media-${active.id}`}
                    className="absolute inset-0"
                    initial={reduceMotion ? undefined : { opacity: 0 }} 
                    animate={reduceMotion ? undefined : { opacity: 1 }} 
                    exit={reduceMotion ? undefined : { opacity: 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.92,
                            ease: [0.22, 1, 0.36, 1] as const,
                          }
                    }
                  >
                    <motion.div
                      className="absolute inset-0 scale-[1.12] bg-cover bg-center opacity-40 blur-[68px] saturate-[1.12] will-change-transform" 
                      style={{
                        backgroundImage: `url(${active.image})`,        
                        backgroundPosition: active.imagePosition ?? '62% 32%',
                      }}
                      initial={reduceMotion ? undefined : { opacity: 0.18, scale: 1.18 }}
                      animate={reduceMotion ? undefined : { opacity: 0.42, scale: 1.1 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 1.04 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 1.12,
                              ease: [0.22, 1, 0.36, 1] as const,        
                            }
                      }
                    />
                    <motion.div
                      className="absolute inset-0 will-change-transform"
                      initial={reduceMotion ? undefined : { opacity: 0.08, scale: 1.045, y: 10 }}
                      animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 1.015, y: -4 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 1.08,
                              ease: [0.22, 1, 0.36, 1] as const,        
                            }
                      }
                    >
                      <motion.div
                        layoutId={`library-card-${active.id}`}
                        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 26, mass: 0.9 }}
                        className="absolute inset-0"
                      >
                        <img
                          src={active.image}
                          alt={active.title}
                          className="h-full w-full object-cover [transform:translateZ(0)] will-change-transform"
                          style={{ objectPosition: active.imagePosition ?? '62% 32%' }}
                        />
                      </motion.div>
                    </motion.div>
                    <motion.div
                      className="pointer-events-none absolute inset-0"  
                      style={{
                        background:
                          'radial-gradient(circle_at_50%_40%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.14)_28%,rgba(0,0,0,0.52)_68%,rgba(0,0,0,0.92)_100%),linear-gradient(90deg,rgba(6,7,11,0.96)_0%,rgba(6,7,11,0.54)_22%,rgba(6,7,11,0.18)_44%,rgba(6,7,11,0.26)_63%,rgba(6,7,11,0.76)_82%,rgba(6,7,11,0.96)_100%),linear-gradient(180deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.02)_20%,rgba(0,0,0,0.84)_100%)',
                      }}
                      initial={reduceMotion ? undefined : { opacity: 0.94, scale: 1.035 }}
                      animate={reduceMotion ? undefined : { opacity: 0.7, scale: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0.88 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 1.26,
                              ease: [0.22, 1, 0.36, 1] as const,        
                            }
                      }
                    />
                    <motion.div
                      className="pointer-events-none absolute inset-0"  
                      style={{
                        background:
                          'radial-gradient(circle_at_48%_32%,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_16%,transparent_30%),radial-gradient(circle_at_22%_42%,rgba(255,255,255,0.06)_0%,transparent_30%)',       
                      }}
                      initial={reduceMotion ? undefined : { opacity: 0.65, scale: 1.08 }}
                      animate={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
                      exit={reduceMotion ? undefined : { opacity: 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 1.18,
                              ease: [0.22, 1, 0.36, 1] as const,        
                            }
                      }
                    />
                  </motion.div>
                </AnimatePresence>
                <AnimatePresence mode="sync">
                  <motion.div
                    key={`hero-accent-${active.id}`}
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle_at_50%_28%, ${active.accent}1f 0%, transparent 26%), radial-gradient(circle_at_16%_74%, rgba(255,78,61,0.16) 0%, transparent 28%)`,
                    }}
                    initial={reduceMotion ? undefined : { opacity: 0, scale: 1.08 }}
                    animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 1,
                            ease: [0.22, 1, 0.36, 1] as const,
                          }
                    }
                  />
                </AnimatePresence>
                <div className="relative z-10 flex min-h-[640px] flex-col p-5 sm:p-7 lg:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <motion.div className="space-y-4" {...reveal(0.06, 18)}>
                      <div className="text-[11px] uppercase tracking-[0.34em] text-white/42">Prometheus Library</div>
                      <motion.div {...reveal(0.12, 18)}>
                        <AnimatedTooltip
                          items={FOUNDER_STRIP.map((item) => ({ ...item }))}
                          activeId={tab === 'uploads' ? founderActiveId : null}
                          onItemClick={(item) => {
                            const match = showcaseItems.find((entry) => entry.title === item.name)
                            if (match) setActiveId(match.id)
                          }}
                          className="pt-1"
                        />
                      </motion.div>
                      <motion.div className="flex flex-wrap gap-2" {...reveal(0.18, 18)}>
                        {TAB_ORDER.map((entry) => {
                          const entryConfig = assetLibrary.getTabConfig(entry)
                          const isActive = tab === entry
                          return (
                            <motion.button
                              key={entry}
                              type="button"
                              onClick={() => onTabChange(entry)}        
                              className={cn(
                                'border px-3 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors',
                                isActive
                                  ? 'border-[#ff6a55]/34 bg-[#161920] text-white shadow-[0_18px_34px_-28px_rgba(255,106,85,0.36)]'
                                  : 'border-white/12 bg-black/18 text-white/62 hover:border-white/22 hover:text-white',
                              )}
                              {...reveal(0.22 + entryConfig.label.length * 0.005, 16)}
                            >
                              {entryConfig.label} <span className="ml-2 text-white/45">{String(assetCounts[entry]).padStart(2, '0')}</span>     
                            </motion.button>
                          )
                        })}
                      </motion.div>
                    </motion.div>

                    <motion.div className="flex items-center gap-2" {...reveal(0.16, 18)}>
                      <Button type="button" onClick={onUploadClick} className="h-10 rounded-md border border-[#ff6a55]/24 bg-[#12151c] px-4 text-white hover:bg-[#171b24]">
                        <UploadCloud className="mr-2 h-4 w-4" />        
                        Upload
                      </Button>
                      <button type="button" className="grid h-10 w-10 place-items-center border border-white/12 bg-black/20 text-white/78 transition-colors hover:bg-white/[0.12] hover:text-white" aria-label="Search library">
                        <Search className="h-4 w-4" />
                      </button>
                      <button type="button" className="grid h-10 w-10 place-items-center border border-white/12 bg-black/20 text-white/78 transition-colors hover:bg-white/[0.12] hover:text-white" aria-label="User profile">
                        <CircleUserRound className="h-4 w-4" />
                      </button>
                    </motion.div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`hero-copy-${active.id}`}
                      className="mt-auto max-w-[620px] pt-24 sm:pt-32"  
                      initial={reduceMotion ? undefined : { opacity: 0, y: 26, filter: 'blur(14px)' }}
                      animate={reduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -10, filter: 'blur(12px)' }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.72,
                              ease: [0.16, 1, 0.3, 1] as const,
                            }
                      }
                    >
                      <motion.div className="flex flex-wrap items-center gap-3 text-xs text-white/56" {...reveal(0.08, 14)}>
                        <span>{active.year}</span>
                        <span className="h-1 w-1 rounded-full bg-white/22" />
                        <span>{active.genre}</span>
                        <span className="border border-white/14 bg-black/16 px-3 py-1 uppercase tracking-[0.24em] text-white/68">{config.eyebrow}</span>
                      </motion.div>

                      <motion.div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/58" {...reveal(0.14, 16)}>
                        <span className="inline-flex items-center gap-2 border border-white/12 bg-black/18 px-3 py-1.5">
                          <Star className="h-3.5 w-3.5 fill-current text-[#ff5f57]" />
                          {active.rating.toFixed(1)} / 10
                        </span>
                        <span>{active.runtime}</span>
                      </motion.div>

                      <motion.h2 className="mt-6 max-w-[520px] text-[clamp(3.6rem,8vw,7rem)] font-black leading-[0.9] tracking-[-0.06em] text-white" style={{ fontFamily: '"Arial Black", "Helvetica Neue", sans-serif' }} {...reveal(0.2, 18)}>
                        {active.title}
                      </motion.h2>
                      <motion.div className="mt-4 max-w-[360px] text-sm uppercase tracking-[0.28em] text-white/58" {...reveal(0.26, 16)}>       
                        {active.subtitle}
                      </motion.div>
                      <motion.p className="mt-6 max-w-[560px] text-[15px] leading-8 text-white/72" {...reveal(0.32, 18)}>
                        {active.description}
                      </motion.p>

                      <motion.div className="mt-8 flex flex-wrap items-center gap-3" {...reveal(0.38, 18)}>
                        <Button className="h-12 rounded-md bg-[#ff4d3f] px-6 text-white shadow-[0_22px_40px_-28px_rgba(255,77,63,0.84)] hover:bg-[#ff6256]">
                          <Play className="mr-2 h-4 w-4 fill-current" />
                          Watch Hero
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          aria-pressed={isActiveSaved}
                          onClick={() => onTogglePreference(active, tab)}
                          className={cn(
                            'h-12 rounded-md border px-6 text-white',   
                            isActiveSaved
                              ? 'border-[#ff6a55]/30 bg-[#131820] hover:bg-[#171d27]'
                              : 'border-white/12 bg-black/18 hover:bg-white/[0.08]',
                          )}
                        >
                          {isActiveSaved ? <Check className="mr-2 h-4 w-4" /> : <Bookmark className="mr-2 h-4 w-4" />}
                          {isActiveSaved ? 'In Preferences' : 'Save Spirit'}
                        </Button>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <motion.div className="border-t border-white/8 bg-[#06070b] px-4 py-5 sm:px-6 sm:py-6" {...reveal(0.28, 22)}>
                <motion.div className="flex flex-wrap items-center justify-between gap-3" {...reveal(0.34, 18)}>
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.3em] text-white/38">Library stack</div>
                    <div className="mt-2 text-lg text-white">{stackTitle}</div>
                  </div>
                  <div className="text-xs uppercase tracking-[0.22em] text-white/38">Hover to inspect, click to focus</div>
                </motion.div>

                <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-6">
                  {posterItems.map((item, index) => (
                    <motion.div key={item.id} {...reveal(0.42 + index * 0.08, 26)}>
                      <button
                        type="button"
                        onClick={() => setActiveId(item.parentId ?? item.id)}
                        className="group text-left"
                      >
                        <HoverTiltMediaCard
                          item={item}
                          active={item.id === active.id}
                          layoutId={`library-card-${item.id}`}
                          imageSizes="(max-width: 1279px) 50vw, 220px"
                          title={item.title}
                          subtitle={item.subtitle}
                          meta={item.runtime}
                          compact={false}
                          reduceMotion={reduceMotion}
                        />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>
        </LayoutGroup>
      </div>
    </div>
  )
}

export function FloatingPreferenceButton({
  active,
  saved,
  onToggle,
  className,
}: {
  active: ShowcaseItem
  saved: boolean
  onToggle: () => void
  className?: string
}) {
  const reduceMotion = useReducedMotion() ?? false

  return (
    <motion.div
      className={cn('pointer-events-auto group relative', className)}
      initial={reduceMotion ? undefined : { opacity: 0, x: 12, scale: 0.92 }}
      animate={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: 0.72,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1] as const,
            }
      }
    >
      <button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? `Remove ${active.title} from preference vault` : `Add ${active.title} to preference vault`}
        title={saved ? `${active.title} saved for training` : `Add ${active.title} to preferences`}
        onClick={onToggle}
        className={cn(
          'group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border text-white backdrop-blur-xl transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-x-1',
          saved
            ? 'border-[#ff8a78]/40 bg-[rgba(24,20,24,0.9)] shadow-[0_18px_40px_-20px_rgba(255,106,85,0.42)]'
            : 'border-white/14 bg-[rgba(12,12,16,0.8)] shadow-[0_18px_40px_-22px_rgba(0,0,0,0.72)] hover:border-white/24',
        )}
      >
        <span className="pointer-events-none absolute inset-[1px] rounded-full bg-[linear-gradient(115deg,rgba(255,255,255,0.03),rgba(255,255,255,0.14),rgba(255,255,255,0.03),rgba(255,255,255,0.08),rgba(255,255,255,0.03))] bg-[length:200%_100%] opacity-60 animate-[library-shimmer_3s_linear_infinite]" />
        <span
          className={cn(
            'pointer-events-none absolute inset-0 rounded-full',        
            saved
              ? 'bg-[radial-gradient(circle_at_30%_30%,rgba(255,106,85,0.22),transparent_42%)]'
              : 'bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1),transparent_44%)]',
          )}
        />
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-black/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          {saved ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
        <span className="pointer-events-none absolute -left-2 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full bg-[#ff6a55]/18 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
      </button>

      <div className="pointer-events-none absolute right-16 top-1/2 w-56 -translate-y-1/2 translate-x-3 scale-[0.98] rounded-[18px] border border-white/10 bg-[linear-gradient(165deg,rgba(9,9,12,0.94)_0%,rgba(18,17,25,0.92)_100%)] px-3.5 py-3 text-left shadow-[0_20px_45px_-24px_rgba(0,0,0,0.86)] backdrop-blur-xl opacity-0 transition-[opacity,transform] duration-220 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100">
        <div className="text-[9px] uppercase tracking-[0.26em] text-white/42">
          {saved ? 'Preference Linked' : 'Train In This Spirit'}
        </div>
        <div className="mt-1.5 text-sm font-semibold text-white">
          {saved ? `${active.title} saved` : `Add ${active.title}`}     
        </div>
        <div className="mt-1.5 text-[11px] leading-4 text-white/62">    
          {saved
            ? 'This character is already in the user preference vault for future callbacks.'
            : 'Save this character as a reusable style reference for future model generations.'}
        </div>
        <div className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-white/10 bg-[#13131a]" />     
      </div>
    </motion.div>
  )
}

function HoverTiltMediaCard({
  item,
  active,
  layoutId,
  imageSizes,
  className,
  title,
  subtitle,
  meta,
  compact = false,
  reduceMotion,
}: {
  item: ShowcaseItem
  active: boolean
  layoutId: string
  imageSizes: string
  className?: string
  title: string
  subtitle?: string
  meta?: string
  compact?: boolean
  reduceMotion: boolean
}) {
  return (
    <motion.div
      layoutId={layoutId}
      className={cn('relative h-full w-full', className)}
      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24 }}
      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.015 }}   
    >
      <div
        className={cn(
          'group relative h-full w-full min-h-[280px] overflow-hidden rounded-[10px] border bg-[#090a0f]',
          active
            ? 'border-white/20 shadow-[0_26px_50px_-30px_rgba(255,93,78,0.38)]'
            : 'border-white/10 shadow-[0_24px_44px_-32px_rgba(0,0,0,0.82)]',
          compact && 'min-h-[240px]',
        )}
      >
        <motion.img
          src={item.image}
          alt={item.title}
          sizes={imageSizes}
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ objectPosition: item.imagePosition ?? 'center' }}    
          animate={reduceMotion ? undefined : { scale: 1 }}
          whileHover={reduceMotion ? undefined : { scale: 1.06 }}       
          transition={reduceMotion ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0%,rgba(0,0,0,0.12)_28%,rgba(0,0,0,0.9)_100%)]" />   
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle_at_22%_12%, ${item.accent}44 0%, transparent 26%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,0.72) 100%)`,
          }}
        />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <div className="rounded-full border border-white/12 bg-black/28 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-white/62 backdrop-blur-md">
            {item.badge}
          </div>
          {active ? (
            <div className="rounded-full border border-[#ff6a55]/24 bg-[#141820]/84 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-white/68">
              Focused
            </div>
          ) : null}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="truncate text-[10px] uppercase tracking-[0.22em] text-white/52">{subtitle}</div>
          <div className="mt-2 line-clamp-2 text-[1.05rem] font-semibold leading-tight text-white">{title}</div>
          {meta ? <div className="mt-2 truncate text-xs text-white/54">{meta}</div> : null}
        </div>
      </div>
    </motion.div>
  )
}
