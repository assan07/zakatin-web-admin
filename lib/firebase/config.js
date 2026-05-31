/**
 * Firebase configuration loader.
 *
 * Reads NEXT_PUBLIC_FIREBASE_* environment variables and exposes:
 *  - firebaseConfig: the object to pass to initializeApp
 *  - isFirebaseConfigured: true only when ALL required keys are set
 *
 * NOTE: This module is safe to import from both client and server
 * components (it does NOT import the Firebase SDK directly).
 */

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID, // optional
}

const REQUIRED_KEYS = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
]

export const isFirebaseConfigured = REQUIRED_KEYS.every(
  (k) => typeof firebaseConfig[k] === 'string' && firebaseConfig[k].length > 0
)

export const missingFirebaseKeys = REQUIRED_KEYS.filter(
  (k) => !firebaseConfig[k] || firebaseConfig[k].length === 0
)

/** Collection names used by the dashboard (read-only). */
export const COLLECTIONS = Object.freeze({
  USERS: 'users',
  MUZAKKI: 'muzakki',
  MUSTAHIQ: 'mustahiq',
  DISTRIBUTIONS: 'distributions',
  DISTRIBUTION_HISTORY: 'distribution_history',
  DEVICES: 'devices',
  SETTINGS: 'settings',
})
