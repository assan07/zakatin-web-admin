'use client'

import { useState, useMemo } from 'react'
import DataTable from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Eye, History, CheckCircle2, Calendar, Wheat, Wallet, Users } from 'lucide-react'
import StatCard from '@/components/admin/StatCard'
import { generateDistributionHistory } from '@/lib/mock-data'
import { formatIDR, formatDate, formatDateTime, formatNumber, formatKg } from '@/lib/format'

function DistributionHistoryPage() {
  const data = useMemo(() => generateDistributionHistory(), [])
  const [selected, setSelected] = useState(null)

  const totalAmount = data.reduce((s, r) => s + r.totalAmount, 0)
  const totalRecipients = data.reduce((s, r) => s + r.recipients, 0)
  const completed = data.filter((r) => r.status === 'Selesai').length

  const statusColor = (s) => {
    if (s === 'Selesai') return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
    if (s === 'Berlangsung') return 'bg-blue-500/15 text-blue-700 dark:text-blue-400'
    return 'bg-amber-500/15 text-amber-700 dark:text-amber-400'
  }

  const columns = [
    { key: 'date', label: 'Tanggal', sortable: true,
      render: (r) => (
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <p className="font-medium leading-tight">{formatDate(r.date)}</p>
            <p className="text-[11px] text-muted-foreground">{r.id}</p>
          </div>
        </div>
      ) },
    { key: 'type', label: 'Jenis', sortable: true,
      render: (r) => <Badge variant="outline" className="rounded-full">{r.type}</Badge> },
    { key: 'totalAmount', label: 'Total Dana', sortable: true,
      render: (r) => <span className="font-semibold">{formatIDR(r.totalAmount)}</span>,
      export: (r) => r.totalAmount },
    { key: 'recipients', label: 'Penerima', sortable: true, render: (r) => `${r.recipients} orang` },
    { key: 'status', label: 'Status',
      render: (r) => <Badge className={`rounded-full ${statusColor(r.status)} hover:opacity-90`} variant="secondary">{r.status}</Badge> },
    { key: 'actions', label: 'Aksi',
      render: (r) => (
        <Button variant="ghost" size="sm" className="rounded-lg gap-1" onClick={() => setSelected(r)}>
          <Eye className="h-3.5 w-3.5" /> Detail
        </Button>
      ) },
  ]

  const filters = [
    { key: 'type', label: 'Jenis', options: ['Zakat Fitrah','Zakat Maal','Infaq','Sedekah'].map((v) => ({ value: v, label: v })) },
    { key: 'status', label: 'Status', options: ['Selesai','Berlangsung','Dijadwalkan'].map((v) => ({ value: v, label: v })) },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Distribusi" value={formatNumber(data.length)} sub="Periode 2025" icon={History} tone="primary" />
        <StatCard title="Total Dana Disalurkan" value={formatIDR(totalAmount, { compact: true })} icon={Wallet} tone="gold" />
        <StatCard title="Total Penerima" value={formatNumber(totalRecipients)} icon={Users} tone="info" />
        <StatCard title="Distribusi Selesai" value={`${completed} / ${data.length}`} icon={CheckCircle2} tone="success" />
      </div>

      <DataTable
        title="Riwayat Distribusi"
        data={data}
        columns={columns}
        searchKeys={['id','type','notes']}
        filters={filters}
      />

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="rounded-2xl max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><History className="h-4 w-4" /></span>
                  Detail Distribusi {selected.id}
                </DialogTitle>
                <DialogDescription>{selected.notes}</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {[
                  { label: 'Tanggal', value: formatDateTime(selected.date), icon: Calendar },
                  { label: 'Jenis Distribusi', value: selected.type, icon: History },
                  { label: 'Total Dana', value: formatIDR(selected.totalAmount), icon: Wallet },
                  { label: 'Beras', value: selected.totalRice ? formatKg(selected.totalRice) : '-', icon: Wheat },
                  { label: 'Penerima', value: `${selected.recipients} orang`, icon: Users },
                  { label: 'Status', value: selected.status, icon: CheckCircle2 },
                ].map((f) => {
                  const Ic = f.icon
                  return (
                    <div key={f.label} className="p-3 rounded-xl border bg-muted/30">
                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground uppercase tracking-wide">
                        <Ic className="h-3 w-3" /> {f.label}
                      </div>
                      <p className="font-semibold mt-1">{f.value}</p>
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DistributionHistoryPage
