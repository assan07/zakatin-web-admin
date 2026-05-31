'use client'

import DataTable from '@/components/admin/DataTable'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { generateMuzakki } from '@/lib/mock-data'
import { formatIDR, formatDate, formatNumber } from '@/lib/format'
import { Users, Wallet, Wheat, CheckCircle2 } from 'lucide-react'
import StatCard from '@/components/admin/StatCard'
import { useMemo } from 'react'

function MuzakkiPage() {
  const data = useMemo(() => generateMuzakki(48), [])
  const totalMoney = data.reduce((s, r) => s + r.amount, 0)
  const totalRice = data.reduce((s, r) => s + r.riceKg, 0)
  const paid = data.filter((r) => r.status === 'Lunas').length

  const columns = [
    { key: 'name', label: 'Nama', sortable: true,
      render: (r) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
            {r.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
          </div>
          <div className="min-w-0">
            <p className="font-medium leading-tight truncate">{r.name}</p>
            <p className="text-[11px] text-muted-foreground">{r.id} · {r.phone}</p>
          </div>
        </div>
      ) },
    { key: 'address', label: 'Alamat', render: (r) => <span className="text-muted-foreground">{r.address}</span> },
    { key: 'familyMembers', label: 'Tanggungan', sortable: true, render: (r) => <span className="font-medium">{r.familyMembers} jiwa</span> },
    { key: 'zakatType', label: 'Jenis Zakat',
      render: (r) => <Badge variant="outline" className="rounded-full">{r.zakatType}</Badge> },
    { key: 'amount', label: 'Jumlah', sortable: true,
      render: (r) => (
        <div className="text-right">
          <p className="font-semibold">{formatIDR(r.amount)}</p>
          {r.riceKg > 0 && <p className="text-[11px] text-muted-foreground">+{r.riceKg} kg beras</p>}
        </div>
      ),
      export: (r) => r.amount },
    { key: 'paymentDate', label: 'Tgl Bayar', sortable: true, render: (r) => formatDate(r.paymentDate) },
    { key: 'status', label: 'Status',
      render: (r) => (
        <Badge className={`rounded-full ${r.status === 'Lunas' ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20' : 'bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20'}`} variant="secondary">
          {r.status}
        </Badge>
      ) },
  ]

  const filters = [
    { key: 'zakatType', label: 'Jenis', options: ['Zakat Fitrah','Zakat Maal','Zakat Penghasilan','Zakat Perdagangan'].map((v) => ({ value: v, label: v })) },
    { key: 'status', label: 'Status', options: [{ value: 'Lunas', label: 'Lunas' }, { value: 'Pending', label: 'Pending' }] },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Muzakki" value={formatNumber(data.length)} icon={Users} tone="primary" />
        <StatCard title="Zakat Uang Terkumpul" value={formatIDR(totalMoney, { compact: true })} icon={Wallet} tone="gold" />
        <StatCard title="Zakat Beras" value={`${formatNumber(totalRice)} kg`} icon={Wheat} tone="warning" />
        <StatCard title="Sudah Lunas" value={`${paid} / ${data.length}`} sub={`${Math.round((paid/data.length)*100)}% pembayar`} icon={CheckCircle2} tone="success" />
      </div>

      <DataTable
        title="Muzakki"
        data={data}
        columns={columns}
        searchKeys={['name','address','id','nik','phone']}
        filters={filters}
      />
    </div>
  )
}

export default MuzakkiPage
