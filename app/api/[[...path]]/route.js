import { NextResponse } from 'next/server'

// Minimal API — the dashboard is offline-first / Firebase-backed. This is a placeholder.
export async function GET() {
  return NextResponse.json({ ok: true, app: 'Zakatin Admin', message: 'Dasbor Zakatin siap.' })
}

export async function POST() {
  return NextResponse.json({ ok: true })
}
