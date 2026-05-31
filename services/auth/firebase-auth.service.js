'use client'

/**
 * Firebase Authentication adapter.
 *
 * Wraps Firebase Auth APIs and resolves the admin role from Firestore
 * (users/{uid}.role === 'admin').
 */

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
} from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { getFirebaseAuth, getFirebaseDb } from '@/lib/firebase/client'
import { COLLECTIONS } from '@/lib/firebase/config'

/** Map Firebase Auth error codes to user-friendly Indonesian messages. */
function friendlyAuthError(err) {
  const code = err?.code || ''
  const map = {
    'auth/invalid-email': 'Format email tidak valid.',
    'auth/user-disabled': 'Akun ini telah dinonaktifkan.',
    'auth/user-not-found': 'Akun tidak ditemukan.',
    'auth/wrong-password': 'Kata sandi salah.',
    'auth/invalid-credential': 'Email atau kata sandi salah.',
    'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi nanti.',
    'auth/network-request-failed': 'Tidak dapat terhubung ke server.',
  }
  return map[code] || err?.message || 'Gagal masuk.'
}

async function fetchAdminProfile(firebaseUser) {
  try {
    const db = getFirebaseDb()
    const ref = doc(db, COLLECTIONS.USERS, firebaseUser.uid)
    const snap = await getDoc(ref)
    if (!snap.exists()) return { role: null, profile: null }
    const data = snap.data() || {}
    return { role: data.role || null, profile: data }
  } catch (e) {
    console.warn('[auth] Failed to fetch user role:', e)
    return { role: null, profile: null, error: e }
  }
}

function normalize(firebaseUser, role, profile) {
  if (!firebaseUser) return null
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    displayName: profile?.displayName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Admin',
    photoURL: firebaseUser.photoURL || null,
    role: role || 'guest',
    village: profile?.village || null,
    profile: profile || null,
    provider: 'firebase',
  }
}

export const firebaseAuthService = {
  provider: 'firebase',

  /** Subscribe to auth state changes. Returns unsubscribe fn. */
  onAuthStateChanged(callback) {
    const auth = getFirebaseAuth()
    return onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) return callback(null)
      const { role, profile } = await fetchAdminProfile(fbUser)
      callback(normalize(fbUser, role, profile))
    })
  },

  async login({ email, password }) {
    const auth = getFirebaseAuth()
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password)
      const { role, profile } = await fetchAdminProfile(cred.user)
      return normalize(cred.user, role, profile)
    } catch (err) {
      const e = new Error(friendlyAuthError(err))
      e.code = err?.code
      throw e
    }
  },

  async logout() {
    const auth = getFirebaseAuth()
    await fbSignOut(auth)
  },
}
