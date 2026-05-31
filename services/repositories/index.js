'use client'

/**
 * Domain repositories — one per Firestore collection.
 *
 * The dashboard reads ONLY. The Flutter mobile app writes (source of truth).
 */

import { createRepository } from '@/lib/firebase/repository'
import { COLLECTIONS } from '@/lib/firebase/config'

export const usersRepo = createRepository(COLLECTIONS.USERS)
export const muzakkiRepo = createRepository(COLLECTIONS.MUZAKKI)
export const mustahiqRepo = createRepository(COLLECTIONS.MUSTAHIQ)
export const distributionsRepo = createRepository(COLLECTIONS.DISTRIBUTIONS)
export const distributionHistoryRepo = createRepository(COLLECTIONS.DISTRIBUTION_HISTORY)
export const devicesRepo = createRepository(COLLECTIONS.DEVICES)
export const settingsRepo = createRepository(COLLECTIONS.SETTINGS)
