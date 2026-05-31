'use client'

import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, ArrowUpDown, ChevronLeft, ChevronRight, Download, Filter } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

export default function DataTable({
  data = [],
  columns = [],
  searchKeys = [],
  filters = [], // [{ key, label, options: [{value,label}] }]
  pageSize: initialPageSize = 10,
  exportable = true,
  emptyMessage = 'Tidak ada data',
  title,
}) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(initialPageSize)
  const [sort, setSort] = useState({ key: null, dir: 'asc' })
  const [filterValues, setFilterValues] = useState({})

  const filtered = useMemo(() => {
    let rows = data
    if (search && searchKeys.length) {
      const q = search.toLowerCase()
      rows = rows.filter((r) => searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(q)))
    }
    for (const [k, v] of Object.entries(filterValues)) {
      if (v && v !== 'all') rows = rows.filter((r) => String(r[k]) === String(v))
    }
    if (sort.key) {
      rows = [...rows].sort((a, b) => {
        const av = a[sort.key]
        const bv = b[sort.key]
        if (av == null) return 1
        if (bv == null) return -1
        if (typeof av === 'number' && typeof bv === 'number') return sort.dir === 'asc' ? av - bv : bv - av
        return sort.dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
      })
    }
    return rows
  }, [data, search, filterValues, sort, searchKeys])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  const handleSort = (col) => {
    if (!col.sortable) return
    setSort((s) => (s.key === col.key ? { key: col.key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key: col.key, dir: 'asc' }))
  }

  const handleExport = () => {
    const csv = [
      columns.map((c) => c.label).join(','),
      ...filtered.map((r) => columns.map((c) => `"${String(c.export ? c.export(r) : r[c.key] ?? '').replace(/"/g, '""')}"`).join(',')),
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(title || 'data').toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Data berhasil diekspor')
  }

  return (
    <Card className="rounded-2xl border overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center gap-3 p-4 border-b">
        <div className="relative flex-1 min-w-0 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            placeholder="Cari…"
            className="pl-9 rounded-xl h-10"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <Select
              key={f.key}
              value={filterValues[f.key] || 'all'}
              onValueChange={(v) => { setFilterValues((p) => ({ ...p, [f.key]: v })); setPage(1) }}
            >
              <SelectTrigger className="w-[160px] rounded-xl h-10">
                <Filter className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                <SelectValue placeholder={f.label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua {f.label}</SelectItem>
                {f.options.map((o) => (
                  <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
          {exportable && (
            <Button onClick={handleExport} variant="outline" className="rounded-xl h-10 gap-2">
              <Download className="h-4 w-4" /> Ekspor
            </Button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              {columns.map((c) => (
                <TableHead key={c.key} className="whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <button
                    onClick={() => handleSort(c)}
                    className={`inline-flex items-center gap-1 ${c.sortable ? 'hover:text-foreground' : 'cursor-default'}`}
                  >
                    {c.label}
                    {c.sortable && <ArrowUpDown className="h-3 w-3" />}
                  </button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center text-sm text-muted-foreground py-10">{emptyMessage}</TableCell>
              </TableRow>
            ) : (
              pageRows.map((row, idx) => (
                <TableRow key={row.id || idx} className="hover:bg-muted/30 transition">
                  {columns.map((c) => (
                    <TableCell key={c.key} className="py-3 text-sm">
                      {c.render ? c.render(row) : row[c.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 border-t">
        <div className="text-xs text-muted-foreground">
          Menampilkan <span className="font-medium text-foreground">{filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1}</span>–<span className="font-medium text-foreground">{Math.min(safePage * pageSize, filtered.length)}</span> dari <span className="font-medium text-foreground">{filtered.length}</span> data
        </div>
        <div className="flex items-center gap-2">
          <Select value={String(pageSize)} onValueChange={(v) => { setPageSize(Number(v)); setPage(1) }}>
            <SelectTrigger className="w-[110px] h-9 rounded-xl text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[10, 25, 50, 100].map((n) => <SelectItem key={n} value={String(n)}>{n} / hal</SelectItem>)}
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl" disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-xs font-medium px-2">Hal {safePage} / {totalPages}</div>
          <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl" disabled={safePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
