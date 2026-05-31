'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/components/auth/AuthProvider'
import { Moon, Loader2, Mail, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'

const schema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(4, 'Kata sandi minimal 4 karakter'),
})

function LoginPage() {
  const router = useRouter()
  const { user, login, loading: authLoading, isFirebase } = useAuth()
  const [showPwd, setShowPwd] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: isFirebase
      ? { email: '', password: '' }
      : { email: 'admin@zakatin.id', password: 'admin123' },
  })

  useEffect(() => {
    if (!authLoading && user) router.replace('/dashboard')
  }, [user, authLoading, router])

  const onSubmit = async (data) => {
    try {
      setSubmitting(true)
      await login(data)
      toast.success('Berhasil masuk', { description: 'Selamat datang di Zakatin Admin' })
      router.replace('/dashboard')
    } catch (e) {
      toast.error('Gagal masuk', { description: e.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Brand panel */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-primary via-primary to-[#0F5A36] text-primary-foreground">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="p" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="none" stroke="currentColor" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#p)" />
          </svg>
        </div>
        <div className="absolute top-10 right-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-10 left-10 h-72 w-72 rounded-full bg-[#1B8C56]/40 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center ring-1 ring-white/20">
              <Moon className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight">Zakatin</div>
              <div className="text-xs opacity-80">Sistem Manajemen Zakat Desa</div>
            </div>
          </div>

          <div className="space-y-6 max-w-md">
            <h2 className="text-4xl font-bold leading-tight text-balance">Kelola zakat desa dengan amanah & transparan.</h2>
            <p className="text-base opacity-90 leading-relaxed">
              Dasbor admin Zakatin membantu pengurus desa memantau muzakki, mustahiq, dan distribusi zakat secara terstruktur — dengan sinkronisasi cloud yang aman.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-4">
              {[
                { v: '8 Asnaf', l: 'Kategori Distribusi' },
                { v: 'Offline-First', l: 'Arsitektur Aplikasi' },
                { v: 'Cloud Sync', l: 'Firebase Backup' },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-white/10 backdrop-blur p-3 ring-1 ring-white/10">
                  <p className="text-sm font-semibold">{s.v}</p>
                  <p className="text-[11px] opacity-80 mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs opacity-80">
            <ShieldCheck className="h-4 w-4" /> Versi 1.0 · 1446 H / 2025 M
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center">
              <Moon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-lg">Zakatin</p>
              <p className="text-xs text-muted-foreground">Admin Panel</p>
            </div>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Masuk ke Admin Panel</h1>
            <p className="text-sm text-muted-foreground mt-2">Silakan masuk menggunakan akun administrator zakat desa Anda.</p>
          </div>

          <Card className="rounded-2xl p-6 md:p-8 border shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" {...register('email')} placeholder="admin@zakatin.id" className="pl-9 h-11 rounded-xl" />
                </div>
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Kata Sandi</Label>
                  <button type="button" className="text-xs text-primary hover:underline">Lupa kata sandi?</button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type={showPwd ? 'text' : 'password'} {...register('password')} placeholder="••••••••" className="pl-9 pr-10 h-11 rounded-xl" />
                  <button type="button" onClick={() => setShowPwd((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
              </div>

              <Button type="submit" disabled={submitting} className="w-full h-11 rounded-xl text-sm font-semibold">
                {submitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Memproses…</> : 'Masuk'}
              </Button>
            </form>

            <div className="mt-5 pt-5 border-t">
              <p className="text-[11px] text-muted-foreground text-center flex items-center justify-center gap-1.5">
                <span className={`inline-block h-1.5 w-1.5 rounded-full ${isFirebase ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
                {isFirebase
                  ? 'Firebase Auth aktif · Gunakan akun admin dari Firebase Console.'
                  : 'Demo Mode · Gunakan email & kata sandi apa saja untuk masuk.'}
              </p>
            </div>
          </Card>

          <p className="text-center text-xs text-muted-foreground mt-8">
            © {new Date().getFullYear()} Zakatin · Sistem Manajemen Zakat Desa
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
