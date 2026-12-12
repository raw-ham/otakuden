import { NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase-admin'

const seedPlayer = { name: 'Aiko Tanaka', mobile: '•••• 4821', score: 9840 }

function maskMobile(mobile: unknown): string {
  if (typeof mobile !== 'string' || !mobile.trim()) {
    return '•••• ----'
  }
  const trimmed = mobile.trim()
  if (trimmed.startsWith('•')) {
    return trimmed
  }
  const digitsOnly = trimmed.replace(/\D/g, '')
  if (digitsOnly.length >= 4) {
    return `•••• ${digitsOnly.slice(-4)}`
  }
  return '•••• ----'
}

export async function GET() {
  try {
    const adminDb = getAdminDb()
    const snapshot = await adminDb
      .collection('leaderboard')
      .orderBy('score', 'desc')
      .limit(100)
      .get()

    if (snapshot.empty) {
      return NextResponse.json([{ id: 'seed-default', ...seedPlayer }])
    }

    const players = snapshot.docs.map((document) => {
      const data = document.data()
      return {
        id: document.id,
        name: typeof data.name === 'string' && data.name.trim() ? data.name.trim() : 'Anonymous Otaku',
        mobile: maskMobile(data.mobile),
        score: typeof data.score === 'number' ? data.score : Number(data.score) || 0,
      }
    })

    return NextResponse.json(players)
  } catch (error) {
    console.error('Leaderboard query error:', error)
    return NextResponse.json(
      { error: 'Failed to retrieve leaderboard rankings' },
      { status: 500 }
    )
  }
}
