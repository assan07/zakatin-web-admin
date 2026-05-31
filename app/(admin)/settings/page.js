'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Wheat, Settings2, User, Palette, Bell, Shield, Save, Sun, Moon, Monitor } from 'lucide-react'
import { useAuth } from '@/components/auth/AuthProvider'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'

function SettingsPage() {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()
  const initials = (user?.displayName || 'A').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()

  const save = () => toast.success('Pengaturan disimpan')

  return (
    <div className="space-y-6">
      <Tabs defaultValue="rice" className="space-y-6">
        <TabsList className="grid grid-cols-3 md:grid-cols-6 gap-1 h-auto p-1 rounded-2xl bg-muted/60">
          <TabsTrigger value="rice" className="rounded-xl gap-2"><Wheat className="h-4 w-4" /><span className="hidden md:inline">Harga Beras</span></TabsTrigger>
          <TabsTrigger value="dist" className="rounded-xl gap-2"><Settings2 className="h-4 w-4" /><span className="hidden md:inline">Distribusi</span></TabsTrigger>
          <TabsTrigger value="profile" className="rounded-xl gap-2"><User className="h-4 w-4" /><span className="hidden md:inline">Profil</span></TabsTrigger>
          <TabsTrigger value="appearance" className="rounded-xl gap-2"><Palette className="h-4 w-4" /><span className="hidden md:inline">Tampilan</span></TabsTrigger>
          <TabsTrigger value="notif" className="rounded-xl gap-2"><Bell className="h-4 w-4" /><span className="hidden md:inline">Notifikasi</span></TabsTrigger>
          <TabsTrigger value="security" className="rounded-xl gap-2"><Shield className="h-4 w-4" /><span className="hidden md:inline">Keamanan</span></TabsTrigger>
        </TabsList>

        <TabsContent value="rice">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Konfigurasi Harga Beras</CardTitle>
              <CardDescription>Atur harga beras untuk konversi zakat fitrah otomatis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Harga per 1 kg</Label>
                  <div className="relative mt-2">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">Rp</span>
                    <Input defaultValue="13500" className="pl-9 h-11 rounded-xl" />
                  </div>
                </div>
                <div>
                  <Label>Jumlah Beras / Jiwa (kg)</Label>
                  <Input defaultValue="2.5" className="h-11 rounded-xl mt-2" />
                </div>
              </div>
              <Separator />
              <div className="grid md:grid-cols-3 gap-4">
                {[{ l: 'Premium', v: '15.000' }, { l: 'Medium', v: '13.500' }, { l: 'Standar', v: '11.500' }].map((p) => (
                  <div key={p.l} className="p-4 rounded-xl border bg-muted/30">
                    <p className="text-xs text-muted-foreground">Kelas {p.l}</p>
                    <p className="text-lg font-bold mt-1">Rp {p.v}</p>
                  </div>
                ))}
              </div>
              <Button onClick={save} className="rounded-xl gap-2"><Save className="h-4 w-4" /> Simpan</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dist">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Konfigurasi Distribusi</CardTitle>
              <CardDescription>Atur persentase alokasi dan kebijakan distribusi default.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { l: 'Kuota Fakir', v: 25 },
                { l: 'Kuota Miskin', v: 25 },
                { l: 'Kuota Amil', v: 10 },
                { l: 'Kuota Muallaf', v: 5 },
                { l: 'Kuota Gharimin', v: 10 },
                { l: 'Kuota Fisabilillah', v: 15 },
                { l: 'Kuota Ibnu Sabil', v: 10 },
              ].map((c) => (
                <div key={c.l} className="grid grid-cols-12 gap-3 items-center">
                  <Label className="col-span-6 md:col-span-4">{c.l}</Label>
                  <div className="col-span-6 md:col-span-3 relative">
                    <Input defaultValue={c.v} className="h-10 rounded-xl pr-7" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">%</span>
                  </div>
                </div>
              ))}
              <Button onClick={save} className="rounded-xl gap-2 mt-2"><Save className="h-4 w-4" /> Simpan</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Profil Administrator</CardTitle>
              <CardDescription>Informasi identitas dan jabatan pengurus zakat desa.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl font-semibold">{initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg">{user?.displayName}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                  <Badge variant="secondary" className="rounded-full mt-2">{user?.role || 'admin'}</Badge>
                </div>
              </div>
              <Separator />
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Nama Lengkap</Label><Input defaultValue={user?.displayName} className="h-11 rounded-xl mt-2" /></div>
                <div><Label>Email</Label><Input defaultValue={user?.email} disabled className="h-11 rounded-xl mt-2" /></div>
                <div><Label>Nama Desa</Label><Input defaultValue={user?.village || 'Desa Sukamaju'} className="h-11 rounded-xl mt-2" /></div>
                <div><Label>Jabatan</Label><Input defaultValue="Ketua Amil Zakat" className="h-11 rounded-xl mt-2" /></div>
                <div><Label>No. Handphone</Label><Input defaultValue="+62 812 3456 7890" className="h-11 rounded-xl mt-2" /></div>
                <div><Label>Kecamatan</Label><Input defaultValue="Cibodas" className="h-11 rounded-xl mt-2" /></div>
              </div>
              <Button onClick={save} className="rounded-xl gap-2"><Save className="h-4 w-4" /> Simpan Profil</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Tampilan</CardTitle>
              <CardDescription>Pilih mode tampilan dasbor.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  { id: 'light', label: 'Mode Terang', icon: Sun },
                  { id: 'dark', label: 'Mode Gelap', icon: Moon },
                  { id: 'system', label: 'Ikuti Sistem', icon: Monitor },
                ].map((opt) => {
                  const Ic = opt.icon
                  const active = theme === opt.id
                  return (
                    <button key={opt.id} onClick={() => setTheme(opt.id)}
                      className={`p-5 rounded-2xl border text-left transition ${active ? 'border-primary bg-primary/5 ring-2 ring-primary/20' : 'hover:bg-muted/40'}`}>
                      <Ic className={`h-6 w-6 mb-3 ${active ? 'text-primary' : 'text-muted-foreground'}`} />
                      <p className="font-medium">{opt.label}</p>
                      <p className="text-xs text-muted-foreground mt-1">{opt.id === 'system' ? 'Otomatis mengikuti OS' : opt.id === 'dark' ? 'Cocok untuk malam hari' : 'Cocok untuk siang hari'}</p>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notif">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Notifikasi</CardTitle>
              <CardDescription>Atur preferensi notifikasi sistem.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-1">
              {[
                { l: 'Notifikasi Sinkronisasi', d: 'Beri tahu saat sinkronisasi berhasil/gagal', v: true },
                { l: 'Notifikasi Antrian Tinggi', d: 'Alert saat antrian upload melebihi 50 record', v: true },
                { l: 'Notifikasi Perangkat Offline', d: 'Beri tahu saat perangkat amil offline lebih 4 jam', v: true },
                { l: 'Notifikasi Distribusi Baru', d: 'Email saat distribusi baru dijadwalkan', v: false },
                { l: 'Notifikasi Laporan Bulanan', d: 'Kirim ringkasan laporan via email setiap bulan', v: true },
              ].map((n) => (
                <div key={n.l} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div>
                    <p className="font-medium">{n.l}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.d}</p>
                  </div>
                  <Switch defaultChecked={n.v} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Keamanan</CardTitle>
              <CardDescription>Pengaturan kata sandi dan akses dasbor.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label>Kata Sandi Saat Ini</Label><Input type="password" className="h-11 rounded-xl mt-2" /></div>
                <div />
                <div><Label>Kata Sandi Baru</Label><Input type="password" className="h-11 rounded-xl mt-2" /></div>
                <div><Label>Konfirmasi Kata Sandi</Label><Input type="password" className="h-11 rounded-xl mt-2" /></div>
              </div>
              <Separator />
              <div className="space-y-3">
                {[
                  { l: 'Otentikasi Dua Faktor (2FA)', d: 'Lapisan keamanan tambahan saat login', v: false },
                  { l: 'Logout Otomatis 30 menit', d: 'Keluar saat tidak ada aktivitas', v: true },
                  { l: 'Catatan Aktivitas (Audit Log)', d: 'Rekam semua aksi admin', v: true },
                ].map((s) => (
                  <div key={s.l} className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium">{s.l}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{s.d}</p>
                    </div>
                    <Switch defaultChecked={s.v} />
                  </div>
                ))}
              </div>
              <Button onClick={save} className="rounded-xl gap-2"><Save className="h-4 w-4" /> Perbarui Keamanan</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default SettingsPage
