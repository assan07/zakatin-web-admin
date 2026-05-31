'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getAuthService, isUsingFirebase } from '@/services/auth'

const AuthContext = createContext({
  user: null,
  loading: true,
  provider: 'mock',
  login: async () => {},
  logout: () => {},
})

export function AuthProvider({ children }) {
  const service = useMemo(() => getAuthService(), [])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    const unsub = service.onAuthStateChanged((u) => {
      if (!mounted) return
      setUser(u)
      setLoading(false)
    })
    return () => {
      mounted = false
      if (typeof unsub === 'function') unsub()
    }
  }, [service])

  const login = async (credentials) => {
    const u = await service.login(credentials)
    setUser(u)
    return u
  }

  const logout = async () => {
    await service.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      provider: service.provider,
      isFirebase: isUsingFirebase(),
      login,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
