export const formatIDR = (n, { compact = false } = {}) => {
  if (n === null || n === undefined || isNaN(n)) return 'Rp 0'
  if (compact) {
    const abs = Math.abs(n)
    if (abs >= 1_000_000_000) return 'Rp ' + (n / 1_000_000_000).toFixed(1).replace('.', ',') + ' M'
    if (abs >= 1_000_000) return 'Rp ' + (n / 1_000_000).toFixed(1).replace('.', ',') + ' Jt'
    if (abs >= 1_000) return 'Rp ' + (n / 1_000).toFixed(0) + ' rb'
  }
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)
}

export const formatNumber = (n) => new Intl.NumberFormat('id-ID').format(n ?? 0)

export const formatKg = (n) => formatNumber(n) + ' kg'

export const formatDate = (d) => {
  if (!d) return '-'
  const date = typeof d === 'string' ? new Date(d) : d
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(date)
}

export const formatDateTime = (d) => {
  if (!d) return '-'
  const date = typeof d === 'string' ? new Date(d) : d
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date)
}

export const currentPeriod = () => {
  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
  const now = new Date()
  return `${months[now.getMonth()]} ${now.getFullYear()}`
}

export const currentHijriYear = () => 1446
