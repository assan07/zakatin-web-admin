'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/auth/AuthProvider'
import { Loader2, ShieldAlert, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

/**
 * Client-side route guard for admin-only pages.
 *
 * Behavior:
 *  - Shows loader while auth state is resolving.
 *  - Redirects to /login when no user is signed in.
 *  - Renders an "access denied" panel when user is signed in but
 *    their `role !== 'admin'`.
 *  - Renders children when authenticated admin.
 */
export default function AuthGuard({ children }) {
  const { user, loading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) router.replace('/login')
  }, [user, loading, router])

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin text-primary" />
          <p className="text-xs">Memverifikasi sesi…</p>
        </div>
      </div>
    )
  }

  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Card className="max-w-md w-full rounded-2xl p-8 text-center">
          <div className="h-14 w-14 rounded-2xl bg-destructive/10 text-destructive mx-auto flex items-center justify-center">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-semibold mt-4">Akses Ditolak</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Akun <span className="font-medium text-foreground">{user.email}</span> berhasil masuk,
            namun tidak memiliki hak akses administrator.
          </p>
          <p className="text-xs text-muted-foreground mt-3">
            Hubungi pengurus untuk mendapatkan hak akses dengan mengatur
            <code className="mx-1 px-1.5 py-0.5 rounded bg-muted text-foreground">users/{user.uid}.role = "admin"</code>
            pada Firestore.
          </p>
          <Button variant="outline" className="rounded-xl gap-2 mt-6" onClick={async () => { await logout(); router.replace('/login') }}>
            <LogOut className="h-4 w-4" /> Keluar
          </Button>
        </Card>
      </div>
    )
  }

  return children
}
