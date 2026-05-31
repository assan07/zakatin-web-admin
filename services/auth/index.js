'use client'

/**
 * Unified authentication service — dispatcher.
 *
 * Selects between Firebase and Mock at runtime based on whether
 * Firebase configuration is present. Both services share the same
 * contract:
 *
 *   - onAuthStateChanged(cb): unsubscribe
 *   - login({ email, password }): Promise<User>
 *   - logout(): Promise<void>
 *   - provider: 'firebase' | 'mock'
 *
 * Switching providers requires no code change — simply set the env vars.
 */

import { isFirebaseConfigured } from '@/lib/firebase/config'
import { firebaseAuthService } from './firebase-auth.service'
import { mockAuthService } from './mock-auth.service'

export function getAuthService() {
  return isFirebaseConfigured ? firebaseAuthService : mockAuthService
}

export function isUsingFirebase() {
  return isFirebaseConfigured
}

export function isUsingMock() {
  return !isFirebaseConfigured
}
