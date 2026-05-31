'use client'

import ChartCard from '@/components/admin/ChartCard'
import StatCard from '@/components/admin/StatCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { HandCoins, BookOpen, Heart, Building2, GraduationCap, Settings2, Save } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { formatIDR } from '@/lib/format'

const CATEGORIES = [
  { key: 'mosque', label: 'Pembangunan Masjid', percent: 30, color: '#157347', icon: Building2, desc: 'Renovasi & pembangunan rumah ibadah' },
  { key: 'education', label: 'Beasiswa Pendidikan', percent: 25, color: '#1B8C56', icon: GraduationCap, desc: 'Bantuan pendidikan anak desa' },
  { key: 'orphan', label: 'Santunan Anak Yatim', percent: 20, color: '#D4A017', icon: Heart, desc: 'Bantuan rutin anak yatim & dhuafa' },
  { key: 'da_wah', label: 'Da’wah & TPA', percent: 15, color: '#F59E0B', icon: BookOpen, desc: 'Operasional TPA, pengajian, da’i' },
  { key: 'social', label: 'Bantuan Sosial', percent: 10, color: '#65A30D', icon: Heart, desc: 'Bencana, kesehatan, kebutuhan darurat' },
]

const TOTAL = 23_780_000

function InfaqDistributionPage() {
  const data = CATEGORIES.map((c) => ({ ...c, amount: Math.round((TOTAL * c.percent) / 100) }))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Infaq Terkumpul" value={formatIDR(TOTAL)} icon={HandCoins} tone="primary" />
        <StatCard title="Total Disalurkan" value={formatIDR(TOTAL * 0.78)} sub="78% dari total" icon={Heart} tone="gold" />
        <StatCard title="Saldo Sisa" value={formatIDR(TOTAL * 0.22)} sub="Akan didistribusikan" icon={HandCoins} tone="success" />
        <StatCard title="Kategori Aktif" value={`${CATEGORIES.length} pos`} icon={Settings2} tone="info" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <ChartCard title="Komposisi Alokasi Infaq" description="Persentase per kategori" className="xl:col-span-1">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="percent" nameKey="label" innerRadius={55} outerRadius={95} stroke="hsl(var(--card))" strokeWidth={2}>
                  {data.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, fontSize: 12 }} formatter={(v, n) => [`${v}%`, n]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <Card className="rounded-2xl xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Pengaturan Distribusi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.map((c) => {
                const Icon = c.icon
                return (
                  <div key={c.key} className="grid grid-cols-12 gap-3 items-center p-3 rounded-xl hover:bg-muted/40 transition">
                    <div className="col-span-12 md:col-span-5 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl flex items-center justify-center" style={{ background: c.color + '20', color: c.color }}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium leading-tight">{c.label}</p>
                        <p className="text-[11px] text-muted-foreground">{c.desc}</p>
                      </div>
                    </div>
                    <div className="col-span-6 md:col-span-2">
                      <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">Persentase</Label>
                      <div className="relative">
                        <Input defaultValue={c.percent} className="h-9 rounded-xl pr-8" />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">%</span>
                      </div>
                    </div>
                    <div className="col-span-6 md:col-span-3">
                      <Label className="text-[10px] uppercase tracking-wide text-muted-foreground">Alokasi</Label>
                      <p className="h-9 flex items-center font-semibold">{formatIDR(c.amount)}</p>
                    </div>
                    <div className="col-span-12 md:col-span-2 flex justify-end">
                      <Badge variant="outline" className="rounded-full">{c.percent}%</Badge>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex justify-end mt-5">
              <Button className="rounded-xl gap-2"><Save className="h-4 w-4" /> Simpan Pengaturan</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default InfaqDistributionPage
