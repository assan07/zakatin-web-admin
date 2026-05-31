'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Users, HeartHandshake, Wallet, HandCoins, History, FileBarChart, RefreshCw, Settings, Moon } from 'lucide-react'

export const NAV_ITEMS = [
  { label: 'Dasbor', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Muzakki', href: '/muzakki', icon: Users },
  { label: 'Mustahiq', href: '/mustahiq', icon: HeartHandshake },
  { label: 'Distribusi Zakat', href: '/zakat-distribution', icon: Wallet },
  { label: 'Distribusi Infaq', href: '/infaq-distribution', icon: HandCoins },
  { label: 'Riwayat Distribusi', href: '/distribution-history', icon: History },
  { label: 'Laporan', href: '/reports', icon: FileBarChart },
  { label: 'Monitoring Sync', href: '/sync', icon: RefreshCw },
  { label: 'Pengaturan', href: '/settings', icon: Settings },
]

export function SidebarBrand() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 px-2 py-1">
      <div className="relative h-10 w-10 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
        <Moon className="h-5 w-5 text-primary-foreground" />
        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-accent ring-2 ring-card" />
      </div>
      <div className="leading-tight">
        <div className="font-bold text-base tracking-tight">Zakatin</div>
        <div className="text-[11px] text-muted-foreground">Admin Panel</div>
      </div>
    </Link>
  )
}

export function SidebarNav({ onNavigate }) {
  const pathname = usePathname()
  return (
    <nav className="flex flex-col gap-1 px-3">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const active = pathname === item.href || pathname.startsWith(item.href + '/')
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
              active
                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            )}
          >
            <Icon className={cn('h-4.5 w-4.5 shrink-0', active ? 'opacity-100' : 'opacity-80')} strokeWidth={2} />
            <span>{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar sticky top-0">
      <div className="px-4 pt-6 pb-4">
        <SidebarBrand />
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin pb-4">
        <SidebarNav />
      </div>
      <div className="px-4 py-4 border-t border-sidebar-border">
        <div className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 p-3 text-xs">
          <p className="font-semibold text-foreground">Tahun Hijriah</p>
          <p className="text-muted-foreground mt-0.5">1446 H</p>
        </div>
      </div>
    </aside>
  )
}
