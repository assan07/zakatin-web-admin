'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Menu, Sun, Moon, Bell, LogOut, User, Calendar, ChevronDown, CheckCircle2, AlertTriangle, Info, XCircle, Flame, Database } from 'lucide-react'
import { SidebarBrand, SidebarNav } from './Sidebar'
import { useAuth } from '@/components/auth/AuthProvider'
import { useRouter, usePathname } from 'next/navigation'
import { currentPeriod, currentHijriYear } from '@/lib/format'
import { getNotifications } from '@/lib/mock-data'
import { NAV_ITEMS } from './Sidebar'

function ProviderBadge() {
  const { isFirebase } = useAuth()
  const Icon = isFirebase ? Flame : Database
  return (
    <div className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-medium ${
      isFirebase
        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
        : 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30'
    }`} title={isFirebase ? 'Terhubung ke Firebase' : 'Mode Demo (mock auth, tanpa Firebase)'}>
      <Icon className="h-3 w-3" />
      {isFirebase ? 'Firebase' : 'Demo Mode'}
    </div>
  )
}


function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isDark = (resolvedTheme || theme) === 'dark'
  if (!mounted) return <Button variant="ghost" size="icon" className="rounded-xl" />
  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-xl"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      title={isDark ? 'Mode Terang' : 'Mode Gelap'}
    >
      {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
    </Button>
  )
}

function Notifications() {
  const items = getNotifications()
  const iconFor = (t) => {
    if (t === 'success') return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
    if (t === 'warning') return <AlertTriangle className="h-4 w-4 text-amber-500" />
    if (t === 'error') return <XCircle className="h-4 w-4 text-destructive" />
    return <Info className="h-4 w-4 text-blue-500" />
  }
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-xl relative">
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive ring-2 ring-card" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0 rounded-2xl">
        <div className="px-4 py-3 border-b flex items-center justify-between">
          <p className="font-semibold text-sm">Notifikasi</p>
          <Badge variant="secondary" className="rounded-full">{items.length} baru</Badge>
        </div>
        <div className="max-h-80 overflow-y-auto scrollbar-thin">
          {items.map((n) => (
            <div key={n.id} className="px-4 py-3 border-b last:border-0 hover:bg-muted/50 transition">
              <div className="flex gap-3">
                <div className="mt-0.5">{iconFor(n.type)}</div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-tight">{n.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-snug">{n.desc}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

function ProfileMenu() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const initials = (user?.displayName || user?.email || 'A').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-muted transition">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">{initials}</AvatarFallback>
          </Avatar>
          <div className="hidden md:block text-left leading-tight">
            <p className="text-sm font-medium">{user?.displayName || 'Admin'}</p>
            <p className="text-[11px] text-muted-foreground">{user?.role || 'admin'}</p>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden md:block" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-2xl">
        <DropdownMenuLabel className="flex flex-col">
          <span>{user?.displayName || 'Admin'}</span>
          <span className="text-xs text-muted-foreground font-normal">{user?.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push('/settings')} className="rounded-lg">
          <User className="h-4 w-4 mr-2" /> Profil Admin
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => { logout(); router.replace('/login') }}
          className="rounded-lg text-destructive focus:text-destructive"
        >
          <LogOut className="h-4 w-4 mr-2" /> Keluar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const current = NAV_ITEMS.find((n) => pathname === n.href || pathname.startsWith(n.href + '/'))
  return (
    <header className="sticky top-0 z-30 border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex items-center justify-between gap-4 px-4 md:px-6 h-16">
        <div className="flex items-center gap-3 min-w-0">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden rounded-xl">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72">
              <div className="px-4 pt-6 pb-4">
                <SidebarBrand />
              </div>
              <SidebarNav />
            </SheetContent>
          </Sheet>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>Zakatin</span>
              <span>/</span>
              <span className="text-foreground font-medium truncate">{current?.label || 'Dasbor'}</span>
            </div>
            <h1 className="text-lg md:text-xl font-semibold tracking-tight truncate">{current?.label || 'Dasbor'}</h1>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border bg-muted/40 text-xs">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            <span className="font-medium">{currentPeriod()}</span>
            <span className="text-muted-foreground">· {currentHijriYear()} H</span>
          </div>
          <ProviderBadge />
          <ThemeToggle />
          <Notifications />
          <div className="ml-1">
            <ProfileMenu />
          </div>
        </div>
      </div>
    </header>
  )
}
