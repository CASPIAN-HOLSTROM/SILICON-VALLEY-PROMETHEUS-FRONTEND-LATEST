---
name: prometheus-mobile-liquid-ui
description: Mobile-first premium frontend redesign skill for Prometheus. Use for React/Next/Tailwind UI audits, responsive layout repair, Apple-grade liquid glass styling, accessibility, performance, and safe incremental frontend refactors.
---

# Prometheus Mobile Liquid UI Skill

## Core Objective
Transform Prometheus into a premium, mobile-first, Apple-grade creator infrastructure interface without breaking existing product logic.

This skill must be used whenever the task involves:
- mobile optimization
- responsive layout repair
- frontend visual hierarchy
- Apple-style UI
- liquid glass/glassmorphism
- touch ergonomics
- dashboard/editor layout
- navigation compaction
- scroll behavior
- frontend performance
- accessibility
- shadcn/Tailwind/React UI refactors

## Non-Negotiable Rules
1. Mobile-first always. Build from 360px width upward.
2. Desktop is not allowed to be the default mental model.
3. Do not hide broken desktop complexity behind overflow.
4. Do not add blur/glass randomly. Glass is a hierarchy tool, not decoration.
5. Do not create tiny tap targets. Minimum practical mobile target: 44px.
6. Do not create horizontal scroll unless it is an intentional carousel/timeline.
7. Do not let icons wrap awkwardly.
8. Do not let buttons split across lines unless explicitly designed.
9. Do not let circular/animated visual elements get clipped.
10. Do not add new dependencies unless absolutely necessary.
11. Do not touch backend/business logic.
12. Do not change billing gates, auth behavior, storage behavior, or API contracts.
13. Preserve working functionality while upgrading presentation.
14. Prefer composable reusable components instead of one-off styling chaos.
15. Every change must be testable at mobile, tablet, and desktop widths.

## Design Doctrine
Prometheus should feel like:
- premium creative operating system
- Apple-like, calm, cinematic, confident
- creator infrastructure, not generic SaaS dashboard
- high signal, low noise
- powerful but not cluttered
- mobile efficient enough to use from a phone

Avoid:
- generic gradient dashboard look
- overly thick borders
- excessive neon
- cramped controls
- desktop sidebars shoved onto mobile
- modals that overflow small screens
- sticky elements that cover important actions
- scroll containers inside scroll containers unless necessary
- decorative glass that reduces readability

## Liquid Glass Doctrine For Web
Use Apple Liquid Glass principles as inspiration, not literal native APIs.

Liquid glass should mean:
- soft translucent panels
- subtle background blur
- layered depth
- light border highlights
- restrained shadows
- motion that feels fluid but not heavy
- surfaces that clarify hierarchy

Liquid glass should not mean:
- blur everywhere
- unreadable text
- low contrast
- GPU-heavy animation spam
- nested translucent cards inside translucent cards inside translucent cards
- huge gradients that dominate the content

Recommended CSS pattern:
- background: rgba(255, 255, 255, 0.06) on dark surfaces
- backdrop-filter: blur(18px) saturate(140%)
- border: 1px solid rgba(255,255,255,0.10)
- box-shadow: subtle, layered, not harsh
- use supports/backdrop-filter fallback
- reduce blur and animation on low-power/mobile contexts

## Mobile Layout Rules
At 360px–480px:
- collapse sidebars into bottom nav, command sheet, drawer, or segmented header
- keep the primary action visible but not intrusive
- group secondary controls into “More”, sheets, popovers, or compact tabs
- use one-column layout
- reduce padding intelligently, not randomly
- prevent text overflow and icon wrapping
- use sticky bottom action bars only when they do not block content
- make scroll behavior smooth and predictable
- avoid nested scroll traps

At 768px–1024px:
- use adaptive two-column layouts where useful
- sidebars can become compact rails
- panels should be resizable or stacked logically
- preserve touch-friendly spacing

At 1280px+:
- restore full workspace power
- use multi-panel layouts
- keep visual hierarchy strong
- avoid stretching content too wide without purpose

## Frontend Audit Checklist
Before coding, inspect:
1. App structure:
   - app/
   - components/
   - lib/
   - styles/
   - tailwind config
   - global CSS
   - editor pages
   - dashboard pages
   - upload flows
   - pricing/billing-related frontend screens only, without changing logic

2. Responsive breakpoints:
   - where layout assumes desktop
   - where fixed widths exist
   - where min-width causes overflow
   - where absolute positioning breaks mobile
   - where height: 100vh causes mobile browser issues
   - where nested containers clip animated elements

3. Navigation:
   - desktop sidebar
   - mobile nav
   - header
   - command areas
   - user/account controls
   - primary CTA placement

4. Editor UX:
   - video preview area
   - timeline
   - controls
   - upload panel
   - captions/text tools
   - export controls
   - any chat/assistant panel
   - any right property inspector

5. Visual quality:
   - typography scale
   - spacing system
   - radius consistency
   - shadow consistency
   - button hierarchy
   - icon sizing
   - cards/panels
   - empty states
   - loading states

6. Accessibility:
   - tap targets
   - focus states
   - keyboard navigation
   - contrast
   - semantic buttons
   - reduced motion

7. Performance:
   - unnecessary rerenders
   - heavy animations on mobile
   - excessive backdrop blur
   - layout thrashing
   - oversized fixed containers
   - unbounded scroll listeners

## Implementation Strategy
Do this in phases.

### Phase 0: Reconnaissance Only
Do not modify code yet.
Report:
- top 10 mobile/responsive failures
- top 10 desktop/tablet layout failures
- files/components responsible
- which components should be refactored first
- risk level for each change
- proposed implementation order

### Phase 1: Foundation
Create or improve reusable primitives:
- responsive shell/layout component
- mobile-safe page container
- glass panel component
- responsive toolbar
- mobile action bar
- responsive sidebar/drawer behavior
- consistent button/icon sizing
- safe-area utilities
- no-scrollbar utility if needed
- reduced-motion handling

Do not redesign every screen yet.

### Phase 2: Critical Flow Upgrade
Prioritize the most important money/product flows:
1. dashboard/home
2. upload/start project flow
3. editor layout
4. preview/timeline/control panels
5. export area
6. pricing/account surfaces only visually, without changing billing logic

### Phase 3: Polish
Add:
- refined motion
- hover/touch states
- empty states
- loading skeletons
- mobile sheets
- better visual hierarchy
- consistent Apple-like depth

### Phase 4: Validation
Run:
- npm run lint if available
- npm run typecheck if available
- npm run build if available
- npm test if available
- inspect at widths: 360, 390, 430, 768, 1024, 1280, 1440
- check for horizontal overflow
- check for clipped animated/circular elements
- check for wrapped icons/buttons
- check for scroll traps
- check reduced motion

## CSS/Tailwind Patterns To Prefer
Use:
- min-w-0 aggressively inside flex/grid children
- overflow-hidden only when intentional
- overflow-x-hidden at page level only if it does not hide real bugs
- text-balance for headings where supported
- text-pretty for body copy where supported
- clamp() for fluid type
- grid instead of complex nested flex where layout needs structure
- sticky headers sparingly
- safe-area-inset-bottom for mobile bottom bars
- motion-reduce variants
- supports-backdrop-filter fallbacks

Avoid:
- w-screen inside nested layouts
- fixed pixel widths on cards
- absolute positioning for core layout
- height: 100vh without mobile-safe fallback
- unchecked z-index escalation
- multiple nested scroll containers
- hover-only interactions on mobile
- icon buttons below 40–44px

## Required Deliverables
When done, report:
1. branch name
2. files changed
3. exact UI problems fixed
4. mobile behavior before/after
5. desktop behavior before/after
6. tests/checks run
7. remaining risks
8. recommended next branch if more work is needed

## Definition Of Done
The work is not complete unless:
- app builds or you clearly report the blocking compile issue
- no horizontal overflow on mobile
- primary flows work on 360px width
- icons/buttons do not wrap awkwardly
- circular/animated visuals are not clipped
- navigation is usable on mobile
- editor controls are grouped logically
- glass effects improve hierarchy instead of reducing readability
- desktop still feels premium
- no backend/business logic was changed