'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Boxes,
  FolderKanban,
  LibraryBig,
  LayoutDashboard,
  Settings,
  Wand2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const MOBILE_NAV_ITEMS = [
  { key: 'studio', label: 'Studio', href: '/', icon: LayoutDashboard },
  { key: 'projects', label: 'Projects', href: '/projects', icon: FolderKanban },
  { key: 'editor', label: 'Editor', href: '/editor', icon: Wand2 },
  { key: 'library', label: 'Library', href: '/assets', icon: LibraryBig },
  { key: 'settings', label: 'Settings', href: '/settings', icon: Settings },
]

export function MobileNav() {
  const pathname = usePathname()

  // Do not show on editor detail pages to maximize screen space
  if (pathname.match(/^\/editor\/[^/]+(?:\/|$)/)) {
    return null
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-white/10 bg-[linear-gradient(180deg,rgba(16,18,24,0.96)_0%,rgba(10,10,14,0.98)_100%)] px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-18px_42px_-28px_rgba(0,0,0,0.82)] backdrop-blur-xl lg:hidden">
      {MOBILE_NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
        const Icon = item.icon

        return (
          <Link
            key={item.key}
            href={item.href}
            className={cn(
              'group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 overflow-hidden transition-colors',
              isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
            )}
          >
            <Icon className={cn('h-5 w-5 transition-transform duration-200', isActive && 'scale-110')} />
            <span className="text-[10px] font-medium tracking-tight">
              {item.label}
            </span>
            {isActive && (
              <span className="absolute bottom-0 h-[2px] w-8 rounded-t-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
