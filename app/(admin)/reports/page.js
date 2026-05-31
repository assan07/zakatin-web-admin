'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, FileSpreadsheet, Download, FileBarChart, Calendar, ArrowRight, TrendingUp } from 'lucide-react'
import { formatIDR, formatNumber, formatKg } from '@/lib/format'
import { toast } from 'sonner'
import ChartCard from '@/components/admin/ChartCard'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { getAnnualComparison } from '@/lib/mock-data'

const tooltipStyle = { backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, fontSize: 12 }

const REPORTS = [
  {
    id: 'r1',
    title: 'Laporan Penerimaan Zakat Tahunan',
    desc: 'Rincian lengkap penerimaan zakat per kategori sepanjang tahun.',
    period: 'Januari – Desember 2025',
    stats: [{ label: 'Total Penerimaan', value: formatIDR(612_400_000) }, { label: 'Total Muzakki', value: '248' }],
    color: 'from-primary/10 to-primary/0',
  },
  {
    id: 'r2',
    title: 'Laporan Distribusi 8 Asnaf',
    desc: 'Distribusi zakat berdasarkan kategori penerima syar’i.',
    period: 'Mei 2025',
    stats: [{ label: 'Mustahiq Dilayani', value: '187' }, { label: 'Dana Disalurkan', value: formatIDR(87_450_000) }],
    color: 'from-accent/15 to-accent/0',
  },
  {
    id: 'r3',
    title: 'Laporan Infaq & Sedekah',
    desc: 'Penerimaan dan penyaluran infaq lima pos kebutuhan desa.',
    period: 'Q2 2025',
    stats: [{ label: 'Total Infaq', value: formatIDR(23_780_000) }, { label: 'Pos Aktif', value: '5' }],
    color: 'from-emerald-500/10 to-emerald-500/0',
  },
  {
    id: 'r4',
    title: 'Laporan Zakat Fitrah',
    desc: 'Pendataan dan pembagian zakat fitrah jelang Idul Fitri.',
    period: 'Ramadhan 1446 H',
    stats: [{ label: 'Beras Terkumpul', value: formatKg(1245) }, { label: 'Penerima', value: '312' }],
    color: 'from-amber-500/10 to-amber-500/0',
  },
  {
    id: 'r5',
    title: 'Laporan Sinkronisasi Data',
    desc: 'Audit log sinkronisasi perangkat amil dengan cloud Firebase.',
    period: '30 hari terakhir',
    stats: [{ label: 'Tingkat Sukses', value: '98.4%' }, { label: 'Perangkat', value: '5' }],
    color: 'from-blue-500/10 to-blue-500/0',
  },
  {
    id: 'r6',
    title: 'Laporan Audit Keuangan',
    desc: 'Ringkasan transparansi pemasukan dan pengeluaran zakat & infaq.',
    period: 'Tahun Berjalan',
    stats: [{ label: 'Saldo Akhir', value: formatIDR(13_240_000) }, { label: 'Transaksi', value: '486' }],
    color: 'from-rose-500/10 to-rose-500/0',
  },
]

function ReportsPage() {
  const handleExport = (format, title) => {
    toast.success(`Mengunduh ${title}`, { description: `Format: ${format.toUpperCase()} · Demo — file simulasi siap diunduh` })
  }
  const annual = getAnnualComparison()

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Pusat Laporan</h2>
          <p className="text-sm text-muted-foreground mt-1">Unduh laporan resmi untuk audit, pelaporan ke MUI, atau arsip desa.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl gap-2" onClick={() => handleExport('pdf', 'Ringkasan Tahunan')}>
            <FileText className="h-4 w-4" /> Ekspor PDF
          </Button>
          <Button className="rounded-xl gap-2" onClick={() => handleExport('xlsx', 'Ringkasan Tahunan')}>
            <FileSpreadsheet className="h-4 w-4" /> Ekspor Excel
          </Button>
        </div>
      </div>

      {/* Yearly summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="rounded-2xl bg-gradient-to-br from-primary to-[#0F5A36] text-primary-foreground border-0">
          <CardHeader>
            <CardDescription className="text-primary-foreground/80">Ringkasan Tahunan 2025</CardDescription>
            <CardTitle className="text-3xl">{formatIDR(612_400_000, { compact: true })}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm opacity-90">Total penerimaan zakat dari 248 muzakki tersebar di 8 dusun.</p>
            <div className="flex items-center gap-1.5 mt-3 text-xs">
              <TrendingUp className="h-3.5 w-3.5" /> Naik 18,6% dari tahun sebelumnya
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardDescription>Ringkasan Penerimaan</CardDescription>
            <CardTitle className="text-3xl text-primary">{formatNumber(248)} Muzakki</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Zakat Fitrah</span><span className="font-medium">{formatKg(1245)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Zakat Maal</span><span className="font-medium">{formatIDR(478_600_000)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Infaq & Sedekah</span><span className="font-medium">{formatIDR(23_780_000)}</span></div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardDescription>Ringkasan Distribusi</CardDescription>
            <CardTitle className="text-3xl text-accent">{formatNumber(312)} Mustahiq</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Sudah Disalurkan</span><span className="font-medium">187 (60%)</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Sedang Diproses</span><span className="font-medium">73 (23%)</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Antrian</span><span className="font-medium">52 (17%)</span></div>
          </CardContent>
        </Card>
      </div>

      <ChartCard title="Perbandingan Tahunan" description="Total penerimaan zakat & infaq per tahun">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={annual} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatIDR(v, { compact: true })} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => formatIDR(v)} />
              <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => v === 'zakat' ? 'Zakat' : 'Infaq'} />
              <Bar dataKey="zakat" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
              <Bar dataKey="infaq" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      {/* Report list */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {REPORTS.map((r) => (
          <Card key={r.id} className={`rounded-2xl relative overflow-hidden hover:shadow-md transition`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${r.color} pointer-events-none`} />
            <div className="relative">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-card border flex items-center justify-center text-primary">
                    <FileBarChart className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="rounded-full text-[10px] gap-1"><Calendar className="h-3 w-3" /> {r.period}</Badge>
                </div>
                <CardTitle className="text-base mt-3">{r.title}</CardTitle>
                <CardDescription className="text-xs">{r.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {r.stats.map((s) => (
                    <div key={s.label} className="p-2.5 rounded-xl bg-card/80 border">
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
                      <p className="text-sm font-bold mt-0.5">{s.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-xl gap-1.5 flex-1" onClick={() => handleExport('pdf', r.title)}>
                    <FileText className="h-3.5 w-3.5" /> PDF
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-xl gap-1.5 flex-1" onClick={() => handleExport('xlsx', r.title)}>
                    <FileSpreadsheet className="h-3.5 w-3.5" /> Excel
                  </Button>
                  <Button size="sm" className="rounded-xl" onClick={() => toast.info('Membuka pratinjau laporan')}>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default ReportsPage
