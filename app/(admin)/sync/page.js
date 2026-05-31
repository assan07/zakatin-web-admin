'use client'

import ChartCard from '@/components/admin/ChartCard'
import StatCard from '@/components/admin/StatCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { CloudUpload, RefreshCw, Smartphone, Wifi, WifiOff, AlertTriangle, CheckCircle2, Database, ArrowUp, ArrowDown } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts'
import { getSyncStats, getSyncTimeline, getDevices } from '@/lib/mock-data'
import { formatDateTime, formatNumber } from '@/lib/format'
import { toast } from 'sonner'
import { useState } from 'react'

const tooltipStyle = { backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, fontSize: 12 }

function SyncPage() {
  const stats = getSyncStats()
  const timeline = getSyncTimeline()
  const devices = getDevices()
  const [syncing, setSyncing] = useState(false)

  const handleSync = () => {
    setSyncing(true)
    toast.info('Memulai sinkronisasi manual…')
    setTimeout(() => { setSyncing(false); toast.success('Sinkronisasi selesai', { description: '23 data berhasil diunggah ke Firebase' }) }, 1800)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">Sinkronisasi terakhir</p>
          <h2 className="text-xl font-semibold tracking-tight">{formatDateTime(stats.lastSync)}</h2>
        </div>
        <Button onClick={handleSync} disabled={syncing} className="rounded-xl gap-2 self-start md:self-auto">
          <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
          {syncing ? 'Menyinkronkan…' : 'Sinkronisasi Sekarang'}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Total Record" value={formatNumber(stats.totalRecords)} icon={Database} tone="primary" />
        <StatCard title="Perangkat Online" value={formatNumber(stats.connectedDevices)} icon={Wifi} tone="success" />
        <StatCard title="Perangkat Offline" value={formatNumber(stats.offlineDevices)} icon={WifiOff} tone="rose" />
        <StatCard title="Antrian Upload" value={formatNumber(stats.pendingUpload)} icon={CloudUpload} tone="warning" />
        <StatCard title="Tingkat Sukses" value={`${stats.successRate}%`} icon={CheckCircle2} tone="gold" />
        <StatCard title="Error Sync" value={formatNumber(stats.syncErrors)} icon={AlertTriangle} tone="info" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <ChartCard title="Aktivitas Sinkronisasi (14 hari)" description="Jumlah operasi sukses vs gagal per hari" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeline} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v, n) => [v, n === 'success' ? 'Sukses' : 'Gagal']} />
                <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => v === 'success' ? 'Sukses' : 'Gagal'} />
                <Bar dataKey="success" stackId="a" fill="hsl(var(--chart-1))" radius={[0, 0, 0, 0]} />
                <Bar dataKey="failed" stackId="a" fill="hsl(var(--destructive))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Kesehatan Sinkronisasi" description="Tingkat keberhasilan periode berjalan">
          <div className="h-72 relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="75%" outerRadius="100%" data={[{ name: 'success', value: stats.successRate }]} startAngle={90} endAngle={-270}>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar dataKey="value" fill="hsl(var(--chart-1))" cornerRadius={20} background={{ fill: 'hsl(var(--muted))' }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-4xl font-bold">{stats.successRate}%</p>
              <p className="text-xs text-muted-foreground mt-1">Sukses Sync</p>
              <Badge variant="secondary" className="mt-3 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">Optimal</Badge>
            </div>
          </div>
        </ChartCard>
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">Perangkat Tersinkronisasi</CardTitle>
            <Badge variant="secondary" className="rounded-full">{devices.length} perangkat</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {devices.map((d) => (
              <div key={d.id} className="flex flex-col md:flex-row md:items-center gap-3 p-4 rounded-xl border hover:bg-muted/30 transition">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${d.status === 'online' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-muted text-muted-foreground'}`}>
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{d.name}</p>
                      <Badge variant="secondary" className={`rounded-full text-[10px] ${d.status === 'online' ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-700 dark:text-rose-400'}`}>
                        {d.status === 'online' ? <Wifi className="h-3 w-3 mr-1" /> : <WifiOff className="h-3 w-3 mr-1" />}
                        {d.status === 'online' ? 'Online' : 'Offline'}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{d.user} · {d.id} · Aktif {formatDateTime(d.lastSeen)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 md:gap-8">
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Antrian</p>
                    <p className="font-semibold">{d.pending} data</p>
                  </div>
                  <div className="flex flex-col gap-1 w-32 hidden md:flex">
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1"><ArrowUp className="h-3 w-3" /> Upload</span>
                      <span>{Math.max(0, 100 - d.pending * 2)}%</span>
                    </div>
                    <Progress value={Math.max(10, 100 - d.pending * 2)} className="h-1.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default SyncPage
