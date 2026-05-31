'use client'

/**
 * Mock authentication service.
 *
 * Used automatically when NEXT_PUBLIC_FIREBASE_* environment variables
 * are not configured — enables demo / development without Firebase.
 *
 * Any email + password (>=4 chars) is accepted. Persisted in localStorage.
 */

const STORAGE_KEY = 'zakatin-mock-auth-user'

function read() {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

function write(user) {
  if (typeof window === 'undefined') return
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  else localStorage.removeItem(STORAGE_KEY)
}

function buildUser(email) {
  const name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return {
    uid: 'mock-' + email.split('@')[0],
    email,
    displayName: name,
    photoURL: null,
    role: 'admin', // demo mode always grants admin
    village: 'Desa Sukamaju (Demo)',
    profile: null,
    provider: 'mock',
  }
}

export const mockAuthService = {
  provider: 'mock',

  onAuthStateChanged(callback) {
    // Emit current state once asynchronously to mimic Firebase behavior.
    let active = true
    const emit = () => { if (active) callback(read()) }
    Promise.resolve().then(emit)

    // Listen for changes across tabs.
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) emit()
    }
    if (typeof window !== 'undefined') window.addEventListener('storage', onStorage)
    return () => {
      active = false
      if (typeof window !== 'undefined') window.removeEventListener('storage', onStorage)
    }
  },

  async login({ email, password }) {
    await new Promise((r) => setTimeout(r, 500))
    if (!email || !password) throw new Error('Email & kata sandi wajib diisi')
    if (password.length < 4) throw new Error('Kata sandi minimal 4 karakter')
    const user = buildUser(email)
    write(user)
    return user
  },

  async logout() {
    write(null)
  },
}
