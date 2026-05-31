'use client'

import StatCard from '@/components/admin/StatCard'
import ChartCard from '@/components/admin/ChartCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, HeartHandshake, Wallet, Wheat, HandCoins, CloudUpload, TrendingUp, ArrowUpRight } from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { getDashboardStats, getZakatTrend, getInfaqTrend, getMonthlyCollection, getAnnualComparison, getDistributionByCategory } from '@/lib/mock-data'
import { formatIDR, formatKg, formatNumber } from '@/lib/format'
import { useAuth } from '@/components/auth/AuthProvider'

const tooltipStyle = {
  backgroundColor: 'hsl(var(--card))',
  border: '1px solid hsl(var(--border))',
  borderRadius: 12,
  fontSize: 12,
  color: 'hsl(var(--foreground))',
}

function DashboardPage() {
  const { user } = useAuth()
  const stats = getDashboardStats()
  const zakatTrend = getZakatTrend()
  const infaqTrend = getInfaqTrend()
  const monthly = getMonthlyCollection()
  const annual = getAnnualComparison()
  const byCategory = getDistributionByCategory()

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">Assalamu’alaikum,</p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mt-1">{user?.displayName || 'Admin Zakatin'}</h2>
          <p className="text-sm text-muted-foreground mt-1">Ringkasan operasional zakat desa untuk periode berjalan.</p>
        </div>
        <Badge variant="secondary" className="rounded-full px-3 py-1.5 gap-2 self-start md:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Sinkronisasi aktif
        </Badge>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Total Muzakki" value={formatNumber(stats.totalMuzakki)} delta={stats.muzakkiGrowth} icon={Users} tone="primary" />
        <StatCard title="Total Mustahiq" value={formatNumber(stats.totalMustahiq)} delta={stats.mustahiqGrowth} icon={HeartHandshake} tone="gold" />
        <StatCard title="Total Zakat Uang" value={formatIDR(stats.totalZakatMoney, { compact: true })} delta={stats.zakatGrowth} icon={Wallet} tone="success" />
        <StatCard title="Total Zakat Beras" value={formatKg(stats.totalZakatRice)} delta={stats.riceGrowth} icon={Wheat} tone="warning" />
        <StatCard title="Total Infaq" value={formatIDR(stats.totalInfaq, { compact: true })} delta={stats.infaqGrowth} icon={HandCoins} tone="info" />
        <StatCard title="Antrian Sync" value={formatNumber(stats.pendingSync)} sub={stats.syncStatus} icon={CloudUpload} tone="rose" />
      </div>

      {/* Trend charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <ChartCard title="Tren Penerimaan Zakat" description="Zakat Maal vs Zakat Fitrah (12 bulan)" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={zakatTrend} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gMaal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--chart-1))" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gFitrah" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--chart-2))" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatIDR(v, { compact: true })} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [formatIDR(v), name === 'zakatMaal' ? 'Zakat Maal' : 'Zakat Fitrah']} />
                <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => v === 'zakatMaal' ? 'Zakat Maal' : 'Zakat Fitrah'} />
                <Area type="monotone" dataKey="zakatMaal" stroke="hsl(var(--chart-1))" strokeWidth={2.5} fill="url(#gMaal)" />
                <Area type="monotone" dataKey="zakatFitrah" stroke="hsl(var(--chart-2))" strokeWidth={2.5} fill="url(#gFitrah)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Distribusi 8 Asnaf" description="Alokasi penerima zakat">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byCategory} dataKey="value" nameKey="category" innerRadius={55} outerRadius={90} paddingAngle={2} stroke="hsl(var(--card))" strokeWidth={2}>
                  {byCategory.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v, n) => [`${v}%`, n]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {byCategory.map((c) => (
              <div key={c.category} className="flex items-center gap-2 text-[11px]">
                <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                <span className="text-muted-foreground truncate flex-1">{c.category}</span>
                <span className="font-medium">{c.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Monthly + Annual */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <ChartCard title="Tren Bulanan Penerimaan" description="Total Zakat & Infaq per bulan" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatIDR(v, { compact: true })} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v, n) => [formatIDR(v), n === 'zakat' ? 'Zakat' : 'Infaq']} />
                <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => v === 'zakat' ? 'Zakat' : 'Infaq'} />
                <Bar dataKey="zakat" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
                <Bar dataKey="infaq" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Perbandingan Tahunan" description="Total penerimaan per tahun">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={annual} layout="vertical" margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatIDR(v, { compact: true })} />
                <YAxis type="category" dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v, n) => [formatIDR(v), n === 'zakat' ? 'Zakat' : 'Infaq']} />
                <Bar dataKey="zakat" fill="hsl(var(--chart-1))" radius={[0, 8, 8, 0]} />
                <Bar dataKey="infaq" fill="hsl(var(--chart-2))" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Infaq + Recap */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <ChartCard title="Tren Penerimaan Infaq" description="Total infaq sukarela per bulan" className="xl:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={infaqTrend} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatIDR(v, { compact: true })} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => [formatIDR(v), 'Infaq']} />
                <Line type="monotone" dataKey="infaq" stroke="hsl(var(--chart-2))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--chart-2))' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" /> Ringkasan Periode
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: 'Pencapaian Target', value: '76%', desc: 'Dari target Rp 115 Jt' },
              { label: 'Rata-rata Zakat / Muzakki', value: formatIDR(352620), desc: 'Bulan berjalan' },
              { label: 'Mustahiq Terdistribusi', value: '187 / 312', desc: '60% penerima sudah dilayani' },
              { label: 'Harga Beras (1 kg)', value: 'Rp 13.500', desc: 'Konfigurasi aktif' },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-3 pb-3 border-b last:border-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-sm font-medium">{r.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{r.desc}</p>
                </div>
                <p className="text-sm font-bold text-primary whitespace-nowrap">{r.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashboardPage
