'use client'

import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function StatCard({ title, value, sub, delta, icon: Icon, tone = 'primary' }) {
  const tones = {
    primary: 'from-primary/10 to-primary/0 text-primary',
    gold: 'from-accent/15 to-accent/0 text-accent',
    success: 'from-emerald-500/10 to-emerald-500/0 text-emerald-600 dark:text-emerald-400',
    warning: 'from-amber-500/10 to-amber-500/0 text-amber-600 dark:text-amber-400',
    info: 'from-blue-500/10 to-blue-500/0 text-blue-600 dark:text-blue-400',
    rose: 'from-rose-500/10 to-rose-500/0 text-rose-600 dark:text-rose-400',
  }
  const positive = (delta ?? 0) >= 0
  return (
    <Card className="relative overflow-hidden rounded-2xl border bg-card p-5 transition hover:shadow-md hover:shadow-primary/5">
      <div className={cn('absolute inset-0 bg-gradient-to-br pointer-events-none', tones[tone])} />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground tracking-wide uppercase">{title}</p>
          <p className="mt-2 text-2xl md:text-[26px] font-bold tracking-tight truncate">{value}</p>
          {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
          {delta !== undefined && delta !== null && (
            <div className={cn('mt-3 inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full',
              positive ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400')}>
              {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {positive ? '+' : ''}{delta}% bulan ini
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('h-11 w-11 rounded-2xl flex items-center justify-center bg-card border shadow-sm', tones[tone].split(' ').pop())}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </Card>
  )
}
