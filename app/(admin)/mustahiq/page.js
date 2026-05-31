'use client'

import DataTable from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { generateMustahiq, ASNAF_CATEGORIES } from '@/lib/mock-data'
import { HeartHandshake, CheckCircle2, Clock, AlertCircle } from 'lucide-react'
import StatCard from '@/components/admin/StatCard'
import { formatNumber } from '@/lib/format'
import { useMemo } from 'react'

function MustahiqPage() {
  const data = useMemo(() => generateMustahiq(64), [])
  const distributed = data.filter((r) => r.status === 'Sudah Disalurkan').length
  const processing = data.filter((r) => r.status === 'Sedang Diproses').length
  const pending = data.filter((r) => r.status === 'Belum Disalurkan').length

  const statusBadge = (s) => {
    if (s === 'Sudah Disalurkan') return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
    if (s === 'Sedang Diproses') return 'bg-amber-500/15 text-amber-700 dark:text-amber-400'
    return 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
  }

  const columns = [
    { key: 'name', label: 'Nama', sortable: true,
      render: (r) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-accent/15 text-accent flex items-center justify-center text-xs font-semibold">
            {r.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
          </div>
          <div className="min-w-0">
            <p className="font-medium leading-tight truncate">{r.name}</p>
            <p className="text-[11px] text-muted-foreground">{r.id} · {r.familySize} jiwa</p>
          </div>
        </div>
      ) },
    { key: 'category', label: 'Kategori (Asnaf)', sortable: true,
      render: (r) => <Badge variant="outline" className="rounded-full">{r.category}</Badge> },
    { key: 'address', label: 'Alamat', render: (r) => <span className="text-muted-foreground">{r.address}</span> },
    { key: 'notes', label: 'Keterangan', render: (r) => <span className="text-xs text-muted-foreground">{r.notes}</span> },
    { key: 'status', label: 'Status Distribusi',
      render: (r) => <Badge className={`rounded-full ${statusBadge(r.status)} hover:opacity-90`} variant="secondary">{r.status}</Badge> },
  ]

  const filters = [
    { key: 'category', label: 'Asnaf', options: ASNAF_CATEGORIES.filter((c) => c.percentage > 0).map((c) => ({ value: c.label, label: c.label })) },
    { key: 'status', label: 'Status', options: ['Sudah Disalurkan','Belum Disalurkan','Sedang Diproses'].map((v) => ({ value: v, label: v })) },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Mustahiq" value={formatNumber(data.length)} icon={HeartHandshake} tone="primary" />
        <StatCard title="Sudah Disalurkan" value={formatNumber(distributed)} sub={`${Math.round((distributed/data.length)*100)}% penerima`} icon={CheckCircle2} tone="success" />
        <StatCard title="Sedang Diproses" value={formatNumber(processing)} icon={Clock} tone="warning" />
        <StatCard title="Belum Disalurkan" value={formatNumber(pending)} icon={AlertCircle} tone="rose" />
      </div>

      <DataTable
        title="Mustahiq"
        data={data}
        columns={columns}
        searchKeys={['name','address','id','notes','nik']}
        filters={filters}
      />
    </div>
  )
}

export default MustahiqPage
