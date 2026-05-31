'use client'

import ChartCard from '@/components/admin/ChartCard'
import StatCard from '@/components/admin/StatCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Wallet, Wheat, Users, CheckCircle2 } from 'lucide-react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { getDistributionByCategory, getDashboardStats } from '@/lib/mock-data'
import { formatIDR, formatKg, formatNumber } from '@/lib/format'

const tooltipStyle = {
  backgroundColor: 'hsl(var(--card))',
  border: '1px solid hsl(var(--border))',
  borderRadius: 12,
  fontSize: 12,
  color: 'hsl(var(--foreground))',
}

function ZakatDistributionPage() {
  const rows = getDistributionByCategory()
  const stats = getDashboardStats()
  const totalMoney = rows.reduce((s, r) => s + r.money, 0)
  const totalRice = rows.reduce((s, r) => s + r.rice, 0)
  const totalRecipients = rows.reduce((s, r) => s + r.recipients, 0)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Dana Disalurkan" value={formatIDR(totalMoney, { compact: true })} icon={Wallet} tone="primary" />
        <StatCard title="Beras Disalurkan" value={formatKg(totalRice)} icon={Wheat} tone="warning" />
        <StatCard title="Penerima Terlayani" value={formatNumber(totalRecipients)} icon={Users} tone="gold" />
        <StatCard title="Kategori Aktif" value={`${rows.length} Asnaf`} sub="7 dari 8 asnaf aktif" icon={CheckCircle2} tone="success" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <ChartCard title="Distribusi per Kategori (Persentase)" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rows} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="category" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, 'Persentase']} />
                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                  {rows.map((r, i) => <Cell key={i} fill={r.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Alokasi Dana" description="Per kategori asnaf">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={rows} dataKey="money" nameKey="category" outerRadius={95} stroke="hsl(var(--card))" strokeWidth={2}>
                  {rows.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v, n) => [formatIDR(v), n]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Rincian Distribusi 8 Asnaf</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {rows.map((r) => (
              <div key={r.category} className="grid grid-cols-12 gap-3 items-center pb-4 border-b last:border-0 last:pb-0">
                <div className="col-span-12 md:col-span-3 flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ background: r.color }} />
                  <div>
                    <p className="font-medium">{r.category}</p>
                    <Badge variant="outline" className="rounded-full mt-1 text-[10px]">{r.value}% kuota</Badge>
                  </div>
                </div>
                <div className="col-span-6 md:col-span-3">
                  <p className="text-[11px] text-muted-foreground">Penerima</p>
                  <p className="font-semibold">{formatNumber(r.recipients)} orang</p>
                </div>
                <div className="col-span-6 md:col-span-3">
                  <p className="text-[11px] text-muted-foreground">Dana Disalurkan</p>
                  <p className="font-semibold">{formatIDR(r.money)}</p>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] text-muted-foreground">Beras</span>
                    <span className="text-[11px] font-medium">{formatKg(r.rice)}</span>
                  </div>
                  <Progress value={(r.rice / 350) * 100} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ZakatDistributionPage
