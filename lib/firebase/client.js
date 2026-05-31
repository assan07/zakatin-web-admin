'use client'

/**
 * Firebase Web SDK singleton initializer.
 *
 * Avoids double-initialization during Next.js HMR by reusing
 * the existing app instance when available.
 *
 * Throws helpful errors if accessed while Firebase is not configured
 * — callers should check `isFirebaseAvailable()` first or rely on the
 * unified auth service which handles the fallback automatically.
 */

import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { firebaseConfig, isFirebaseConfigured } from './config'

let _app = null
let _auth = null
let _db = null

function init() {
  if (!isFirebaseConfigured) return false
  if (_app) return true
  try {
    _app = getApps().length ? getApp() : initializeApp(firebaseConfig)
    _auth = getAuth(_app)
    _db = getFirestore(_app)
    // Use local persistence so session survives page refresh
    try { setPersistence(_auth, browserLocalPersistence) } catch (e) { /* non-fatal */ }
    return true
  } catch (e) {
    console.error('[firebase/client] init failed:', e)
    return false
  }
}

export function isFirebaseAvailable() {
  if (typeof window === 'undefined') return false
  return init()
}

export function getFirebaseApp() {
  if (!init()) throw new Error('Firebase is not configured.')
  return _app
}

export function getFirebaseAuth() {
  if (!init()) throw new Error('Firebase Auth is not configured.')
  return _auth
}

export function getFirebaseDb() {
  if (!init()) throw new Error('Firestore is not configured.')
  return _db
}
