'use client'

/**
 * Generic Firestore repository factory (read-only).
 *
 * The dashboard is a monitoring tool — source of truth is the Flutter
 * mobile app's SQLite database, synced into Firestore. We therefore
 * intentionally expose ONLY read methods. Writes from this dashboard
 * are also blocked at the Firestore security-rules layer.
 *
 * Usage:
 *   const muzakkiRepo = createRepository('muzakki')
 *   await muzakkiRepo.list({ orderBy: 'paymentDate', orderDir: 'desc', limit: 50 })
 *   const unsub = muzakkiRepo.subscribe((items) => setRows(items), { ... })
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  orderBy as fbOrderBy,
  limit as fbLimit,
} from 'firebase/firestore'
import { getFirebaseDb, isFirebaseAvailable } from '@/lib/firebase/client'

const defaultTransform = (snap) => ({ id: snap.id, ...snap.data() })

function buildConstraints({ where: whereClauses, orderBy: orderByField, orderDir, limit: limitN }) {
  const cs = []
  if (Array.isArray(whereClauses)) {
    for (const w of whereClauses) {
      if (w && w.field && w.op !== undefined && w.value !== undefined) {
        cs.push(where(w.field, w.op, w.value))
      }
    }
  }
  if (orderByField) cs.push(fbOrderBy(orderByField, orderDir || 'asc'))
  if (limitN) cs.push(fbLimit(limitN))
  return cs
}

export function createRepository(collectionName, transform = defaultTransform) {
  function dbOrThrow() {
    if (!isFirebaseAvailable()) {
      throw new Error(`Firestore unavailable (collection: ${collectionName}). Demo mode.`)
    }
    return getFirebaseDb()
  }

  async function list(options = {}) {
    const db = dbOrThrow()
    const colRef = collection(db, collectionName)
    const cs = buildConstraints(options)
    const q = cs.length ? query(colRef, ...cs) : colRef
    const snap = await getDocs(q)
    return snap.docs.map(transform)
  }

  async function getById(id) {
    const db = dbOrThrow()
    const snap = await getDoc(doc(db, collectionName, id))
    return snap.exists() ? transform(snap) : null
  }

  function subscribe(callback, options = {}, onError) {
    const db = dbOrThrow()
    const colRef = collection(db, collectionName)
    const cs = buildConstraints(options)
    const q = cs.length ? query(colRef, ...cs) : colRef
    return onSnapshot(
      q,
      (snap) => callback(snap.docs.map(transform)),
      (err) => {
        console.error(`[firestore] subscribe error (${collectionName})`, err)
        if (typeof onError === 'function') onError(err)
      }
    )
  }

  function subscribeOne(id, callback, onError) {
    const db = dbOrThrow()
    return onSnapshot(
      doc(db, collectionName, id),
      (snap) => callback(snap.exists() ? transform(snap) : null),
      (err) => {
        console.error(`[firestore] subscribeOne error (${collectionName}/${id})`, err)
        if (typeof onError === 'function') onError(err)
      }
    )
  }

  return { collectionName, list, getById, subscribe, subscribeOne }
}
