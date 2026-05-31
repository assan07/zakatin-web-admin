'use client'

import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext({ user: null, loading: true, login: async () => {}, logout: () => {} })

const STORAGE_KEY = 'zakatin-auth-user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch {}
    setLoading(false)
  }, [])

  const login = async ({ email, password }) => {
    // Mock auth — any email/password works. Placeholder for Firebase Auth.
    await new Promise((r) => setTimeout(r, 600))
    if (!email || !password) throw new Error('Email & kata sandi wajib diisi')
    const mockUser = {
      uid: 'admin-' + email.split('@')[0],
      email,
      displayName: email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      role: 'admin',
      village: 'Desa Sukamaju',
      photoURL: null,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser))
    setUser(mockUser)
    return mockUser
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
