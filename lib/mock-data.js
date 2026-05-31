// Realistic Indonesian village zakat mock data

const FIRST_NAMES = ['Ahmad','Siti','Muhammad','Fatimah','Abdul','Aisyah','Hasan','Khadijah','Yusuf','Maryam','Ibrahim','Halimah','Umar','Zainab','Ali','Ruqayyah','Bilal','Aminah','Hamzah','Sumayyah','Bambang','Sri','Joko','Wati','Agus','Dewi','Bayu','Rina','Eko','Lestari','Hendra','Yuli','Tono','Murni']
const LAST_NAMES = ['Hidayat','Rahman','Saputra','Pratama','Wijaya','Setiawan','Permana','Kusuma','Maulana','Hakim','Suryadi','Hartono','Susanto','Wulandari','Anwar','Fadli','Nuraini','Yulianto','Mansyur','Salim']
const DUSUN = ['Dusun Krajan','Dusun Sumberejo','Dusun Wonosari','Dusun Karangrejo','Dusun Sidodadi','Dusun Tanjungsari','Dusun Mekarjaya','Dusun Cibodas']
const RT_RW = () => `RT ${String(Math.floor(Math.random()*8)+1).padStart(2,'0')}/RW ${String(Math.floor(Math.random()*6)+1).padStart(2,'0')}`

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

// Stable seed-ish RNG so values don't change wildly between renders
let seed = 42
const seededRand = () => {
  seed = (seed * 9301 + 49297) % 233280
  return seed / 233280
}
const sPick = (arr) => arr[Math.floor(seededRand() * arr.length)]
const sRand = (min, max) => Math.floor(seededRand() * (max - min + 1)) + min

const makeName = () => `${sPick(FIRST_NAMES)} ${sPick(LAST_NAMES)}`
const makeAddress = () => `${sPick(DUSUN)}, ${RT_RW().replace(/\d+/g, (m) => String(sRand(1, 8)).padStart(2, '0'))}`

// === Muzakki (Pembayar Zakat) ===
const ZAKAT_TYPES = ['Zakat Fitrah','Zakat Maal','Zakat Penghasilan','Zakat Perdagangan']

export const generateMuzakki = (count = 48) => {
  seed = 42
  return Array.from({ length: count }, (_, i) => {
    const type = sPick(ZAKAT_TYPES)
    const isFitrah = type === 'Zakat Fitrah'
    const familyMembers = sRand(2, 8)
    const amount = isFitrah ? familyMembers * 40000 : sRand(150, 2500) * 10000
    const riceKg = isFitrah ? familyMembers * 2.5 : 0
    const month = sRand(0, 11)
    const day = sRand(1, 28)
    return {
      id: `MZK-${String(i + 1).padStart(4, '0')}`,
      name: makeName(),
      nik: `35${sRand(10,99)}${sRand(100000000000, 999999999999)}`,
      address: makeAddress(),
      phone: `08${sRand(11,38)}${sRand(10000000, 99999999)}`,
      familyMembers,
      zakatType: type,
      amount,
      riceKg,
      paymentDate: new Date(2025, month, day).toISOString(),
      status: sPick(['Lunas','Lunas','Lunas','Lunas','Pending']),
    }
  })
}

// === Mustahiq (Penerima Zakat) — 8 Asnaf ===
export const ASNAF_CATEGORIES = [
  { key: 'fakir', label: 'Fakir', percentage: 25, color: '#157347' },
  { key: 'miskin', label: 'Miskin', percentage: 25, color: '#1B8C56' },
  { key: 'amil', label: 'Amil', percentage: 10, color: '#0F5A36' },
  { key: 'muallaf', label: 'Muallaf', percentage: 5, color: '#D4A017' },
  { key: 'riqab', label: 'Riqab', percentage: 0, color: '#B8860B' },
  { key: 'gharimin', label: 'Gharimin', percentage: 10, color: '#F59E0B' },
  { key: 'fisabilillah', label: 'Fisabilillah', percentage: 15, color: '#16A34A' },
  { key: 'ibnu_sabil', label: 'Ibnu Sabil', percentage: 10, color: '#65A30D' },
]

const STATUSES = ['Sudah Disalurkan','Belum Disalurkan','Sedang Diproses']

export const generateMustahiq = (count = 64) => {
  seed = 99
  return Array.from({ length: count }, (_, i) => {
    const cat = sPick(ASNAF_CATEGORIES.filter((c) => c.percentage > 0))
    const status = sPick(STATUSES)
    return {
      id: `MST-${String(i + 1).padStart(4, '0')}`,
      name: makeName(),
      nik: `35${sRand(10,99)}${sRand(100000000000, 999999999999)}`,
      category: cat.label,
      categoryKey: cat.key,
      address: makeAddress(),
      phone: `08${sRand(11,38)}${sRand(10000000, 99999999)}`,
      familySize: sRand(1, 7),
      notes: sPick(['Janda lansia','Anak yatim','Tidak mampu bekerja','Pelajar kurang mampu','Kepala keluarga sakit','Pengangguran','Petani penggarap']),
      status,
      allocationMoney: status === 'Sudah Disalurkan' ? sRand(15, 75) * 10000 : 0,
      allocationRice: status === 'Sudah Disalurkan' ? sRand(5, 25) : 0,
      distributedAt: status === 'Sudah Disalurkan' ? new Date(2025, sRand(0, 5), sRand(1, 28)).toISOString() : null,
    }
  })
}

// === Aggregate stats ===
export const getDashboardStats = () => ({
  totalMuzakki: 248,
  totalMustahiq: 312,
  totalZakatMoney: 87_450_000,
  totalZakatRice: 1_245, // kg
  totalInfaq: 23_780_000,
  pendingSync: 7,
  muzakkiGrowth: 12.4,
  mustahiqGrowth: 4.1,
  zakatGrowth: 18.6,
  riceGrowth: 9.2,
  infaqGrowth: 22.5,
  syncStatus: 'Sebagian Tersinkronisasi',
})

// === Trend charts (Jan – Dec) ===
const MONTHS = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des']

export const getZakatTrend = () =>
  MONTHS.map((m, i) => ({
    month: m,
    zakatMaal: [4.2, 5.1, 6.0, 7.4, 8.8, 9.6, 7.2, 6.5, 7.8, 8.1, 9.0, 11.4][i],
    zakatFitrah: [0.4, 0.5, 0.8, 1.2, 12.6, 1.0, 0.7, 0.6, 0.8, 0.9, 1.1, 1.3][i],
  })).map((r) => ({ ...r, zakatMaal: Math.round(r.zakatMaal * 1_000_000), zakatFitrah: Math.round(r.zakatFitrah * 1_000_000) }))

export const getInfaqTrend = () =>
  MONTHS.map((m, i) => ({
    month: m,
    infaq: Math.round([1.2, 1.5, 1.8, 2.1, 4.6, 2.0, 1.7, 1.9, 2.2, 2.5, 2.8, 3.2][i] * 1_000_000),
  }))

export const getMonthlyCollection = () =>
  MONTHS.map((m, i) => ({
    month: m,
    zakat: Math.round([4.6, 5.6, 6.8, 8.6, 21.4, 10.6, 7.9, 7.1, 8.6, 9.0, 10.1, 12.7][i] * 1_000_000),
    infaq: Math.round([1.2, 1.5, 1.8, 2.1, 4.6, 2.0, 1.7, 1.9, 2.2, 2.5, 2.8, 3.2][i] * 1_000_000),
  }))

export const getAnnualComparison = () => [
  { year: '2022', zakat: 612_000_000, infaq: 142_000_000 },
  { year: '2023', zakat: 715_500_000, infaq: 168_400_000 },
  { year: '2024', zakat: 824_300_000, infaq: 197_600_000 },
  { year: '2025', zakat: 612_400_000, infaq: 134_800_000 },
]

export const getDistributionByCategory = () =>
  ASNAF_CATEGORIES.filter((c) => c.percentage > 0).map((c) => ({
    category: c.label,
    value: c.percentage,
    recipients: Math.round((312 * c.percentage) / 100),
    money: Math.round((87_450_000 * c.percentage) / 100),
    rice: Math.round((1245 * c.percentage) / 100),
    color: c.color,
  }))

// === Distribution History ===
export const generateDistributionHistory = () => {
  seed = 17
  const items = []
  for (let i = 0; i < 18; i++) {
    const type = sPick(['Zakat Fitrah','Zakat Maal','Infaq','Sedekah'])
    const recipients = sRand(8, 60)
    items.push({
      id: `DST-${String(i + 1).padStart(4, '0')}`,
      date: new Date(2025, sRand(0, 5), sRand(1, 28)).toISOString(),
      type,
      totalAmount: sRand(50, 350) * 100000,
      totalRice: type === 'Zakat Fitrah' ? sRand(20, 200) : 0,
      recipients,
      status: sPick(['Selesai','Selesai','Selesai','Dijadwalkan','Berlangsung']),
      notes: sPick(['Pembagian masjid pusat','Door to door dusun','Pembagian massal balai desa','Distribusi khusus lansia']),
    })
  }
  return items.sort((a, b) => new Date(b.date) - new Date(a.date))
}

// === Sync monitoring ===
export const getSyncStats = () => ({
  lastSync: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
  connectedDevices: 4,
  offlineDevices: 1,
  pendingUpload: 23,
  successRate: 98.4,
  syncErrors: 2,
  totalRecords: 8_412,
})

export const getSyncTimeline = () => {
  seed = 7
  return Array.from({ length: 14 }, (_, i) => ({
    day: `H-${13 - i}`,
    success: sRand(180, 320),
    failed: sRand(0, 8),
  }))
}

export const getDevices = () => [
  { id: 'DEV-001', name: 'Tablet Amil 1', user: 'Ahmad Hidayat', status: 'online', lastSeen: new Date(Date.now() - 2 * 60 * 1000).toISOString(), pending: 0 },
  { id: 'DEV-002', name: 'HP Bendahara', user: 'Siti Rahman', status: 'online', lastSeen: new Date(Date.now() - 5 * 60 * 1000).toISOString(), pending: 3 },
  { id: 'DEV-003', name: 'Tablet Sekretaris', user: 'Bambang Saputra', status: 'online', lastSeen: new Date(Date.now() - 8 * 60 * 1000).toISOString(), pending: 12 },
  { id: 'DEV-004', name: 'HP Ketua RT', user: 'Joko Pratama', status: 'online', lastSeen: new Date(Date.now() - 15 * 60 * 1000).toISOString(), pending: 8 },
  { id: 'DEV-005', name: 'Tablet Lapangan', user: 'Agus Wijaya', status: 'offline', lastSeen: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), pending: 0 },
]

// === Notifications ===
export const getNotifications = () => [
  { id: 1, title: 'Sinkronisasi berhasil', desc: '23 data muzakki baru tersinkron dari Tablet Amil 1', time: '2 mnt lalu', type: 'success' },
  { id: 2, title: 'Antrian sinkronisasi', desc: '7 data menunggu untuk diunggah ke Firebase', time: '15 mnt lalu', type: 'warning' },
  { id: 3, title: 'Distribusi dijadwalkan', desc: 'Pembagian zakat fitrah pada 10 Juni di Balai Desa', time: '1 jam lalu', type: 'info' },
  { id: 4, title: 'Perangkat offline', desc: 'Tablet Lapangan tidak terhubung selama 6 jam', time: '6 jam lalu', type: 'error' },
]
