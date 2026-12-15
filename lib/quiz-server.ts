import { createHmac, timingSafeEqual } from 'node:crypto'
import { FieldValue } from 'firebase-admin/firestore'
import { getAdminDb } from '@/lib/firebase-admin'
import { ANIME_QUESTION_BANK, type AnimeQuestion } from '@/lib/anime-questions'

export const WEB_TIME_LIMIT_SECONDS = 15
export const WHATSAPP_TIME_LIMIT_SECONDS = 20

function hasFirebaseEnv(): boolean {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY,
  )
}

function getSigningSecret(): string {
  return (
    process.env.QUIZ_SIGNING_SECRET ||
    process.env.FIREBASE_PRIVATE_KEY ||
    'otakuden-local-challenge-secret'
  )
}

export function createChallengeToken(questionId: string, issuedAt = Date.now()): string {
  const payload = Buffer.from(JSON.stringify({ q: questionId, t: issuedAt })).toString('base64url')
  const sig = createHmac('sha256', getSigningSecret()).update(payload).digest('base64url')
  return `${payload}.${sig}`
}

export function verifyChallengeToken(
  token: string,
): { questionId: string; issuedAt: number } | null {
  const parts = token.split('.')
  if (parts.length !== 2) return null

  const [payload, sig] = parts
  const expectedSig = createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url')

  const sigBuf = Buffer.from(sig)
  const expectedBuf = Buffer.from(expectedSig)
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      q?: unknown
      t?: unknown
    }
    if (typeof parsed.q === 'string' && typeof parsed.t === 'number') {
      return { questionId: parsed.q, issuedAt: parsed.t }
    }
    return null
  } catch {
    return null
  }
}

export async function loadQuestionBank(): Promise<readonly AnimeQuestion[]> {
  if (!hasFirebaseEnv()) {
    return ANIME_QUESTION_BANK
  }

  try {
    const db = getAdminDb()
    const snapshot = await db.collection('questions').limit(100).get()
    if (snapshot.empty) {
      return ANIME_QUESTION_BANK
    }

    const custom: AnimeQuestion[] = []
    for (const doc of snapshot.docs) {
      const data = doc.data()
      if (
        typeof data.question === 'string' &&
        Array.isArray(data.options) &&
        data.options.length === 4 &&
        typeof data.correctIndex === 'number'
      ) {
        custom.push({
          id: doc.id,
          anime: typeof data.anime === 'string' ? data.anime : 'Anime Trivia',
          difficulty:
            data.difficulty === 'CHUNIN' || data.difficulty === 'JONIN'
              ? data.difficulty
              : 'GENIN',
          points: typeof data.points === 'number' ? data.points : 100,
          question: data.question,
          options: [
            String(data.options[0]),
            String(data.options[1]),
            String(data.options[2]),
            String(data.options[3]),
          ],
          correctIndex: Math.min(3, Math.max(0, data.correctIndex)) as 0 | 1 | 2 | 3,
        })
      }
    }

    return custom.length > 0 ? custom : ANIME_QUESTION_BANK
  } catch (error) {
    console.error('Failed to load Firestore questions, using built-in bank:', error)
    return ANIME_QUESTION_BANK
  }
}

export async function pickRandomQuestion(excludeId?: string | null): Promise<AnimeQuestion> {
  const bank = await loadQuestionBank()
  const pool =
    excludeId && bank.length > 1
      ? bank.filter((q) => q.id !== excludeId)
      : bank
  const index = Math.floor(Math.random() * pool.length)
  return pool[index] ?? bank[0]
}

export type SpeedTier = 'SHINOBI_REFLEX' | 'CHUNIN_PACE' | 'LATE_STRIKE' | 'TIMED_OUT' | 'TAB_VOID'

export interface GradeResult {
  found: boolean
  correct: boolean
  pointsAwarded: number
  alreadyAnswered: boolean
  tooSlow: boolean
  tabSwitched: boolean
  elapsedSeconds: number | null
  speedTier: SpeedTier | null
  correctIndex: number
  correctAnswer: string
  newScore: number | null
  persisted: boolean
}

function computeSpeedAward(
  basePoints: number,
  elapsedSeconds: number | null,
  maxSeconds: number,
  tabSwitched: boolean,
): { points: number; tooSlow: boolean; speedTier: SpeedTier } {
  if (tabSwitched) {
    return { points: 0, tooSlow: false, speedTier: 'TAB_VOID' }
  }
  if (elapsedSeconds === null) {
    return { points: basePoints, tooSlow: false, speedTier: 'CHUNIN_PACE' }
  }
  if (elapsedSeconds > maxSeconds) {
    return { points: 0, tooSlow: true, speedTier: 'TIMED_OUT' }
  }
  if (elapsedSeconds <= 4.5) {
    return {
      points: Math.round(basePoints * 1.5),
      tooSlow: false,
      speedTier: 'SHINOBI_REFLEX',
    }
  }
  if (elapsedSeconds <= 9.5) {
    return { points: basePoints, tooSlow: false, speedTier: 'CHUNIN_PACE' }
  }
  return {
    points: Math.round(basePoints * 0.5),
    tooSlow: false,
    speedTier: 'LATE_STRIKE',
  }
}

export async function gradeAndAwardAnswer(params: {
  questionId: string
  answerIndex: number
  mobile?: string
  name?: string
  issuedAt?: number
  maxSeconds?: number
  tabSwitched?: boolean
}): Promise<GradeResult> {
  const bank = await loadQuestionBank()
  const question = bank.find((q) => q.id === params.questionId)

  if (!question) {
    return {
      found: false,
      correct: false,
      pointsAwarded: 0,
      alreadyAnswered: false,
      tooSlow: false,
      tabSwitched: Boolean(params.tabSwitched),
      elapsedSeconds: null,
      speedTier: null,
      correctIndex: -1,
      correctAnswer: '',
      newScore: null,
      persisted: false,
    }
  }

  const maxSeconds = params.maxSeconds ?? WEB_TIME_LIMIT_SECONDS
  const elapsedSeconds =
    typeof params.issuedAt === 'number'
      ? Math.max(0, Number(((Date.now() - params.issuedAt) / 1000).toFixed(1)))
      : null

  const tabSwitched = Boolean(params.tabSwitched)
  const correct = question.correctIndex === params.answerIndex
  const correctAnswer = question.options[question.correctIndex] ?? ''
  const { points, tooSlow, speedTier } = computeSpeedAward(
    question.points,
    elapsedSeconds,
    maxSeconds,
    tabSwitched,
  )

  const eligibleToAward = correct && !tooSlow && !tabSwitched && points > 0
  const cleanMobile = params.mobile?.trim() ?? ''
  const cleanName = params.name?.trim() || 'WhatsApp Fighter'

  if (!eligibleToAward || !cleanMobile || !hasFirebaseEnv()) {
    return {
      found: true,
      correct,
      pointsAwarded: eligibleToAward ? points : 0,
      alreadyAnswered: false,
      tooSlow,
      tabSwitched,
      elapsedSeconds,
      speedTier,
      correctIndex: question.correctIndex,
      correctAnswer,
      newScore: null,
      persisted: false,
    }
  }

  try {
    const db = getAdminDb()
    const attemptId = `${cleanMobile.replace(/[^a-zA-Z0-9]/g, '')}_${question.id}`
    const attemptRef = db.collection('quiz_attempts').doc(attemptId)
    const existingAttempt = await attemptRef.get()

    if (existingAttempt.exists) {
      return {
        found: true,
        correct: true,
        pointsAwarded: 0,
        alreadyAnswered: true,
        tooSlow: false,
        tabSwitched: false,
        elapsedSeconds,
        speedTier,
        correctIndex: question.correctIndex,
        correctAnswer,
        newScore: null,
        persisted: true,
      }
    }

    await attemptRef.set({
      mobile: cleanMobile,
      questionId: question.id,
      points,
      elapsedSeconds,
      answeredAt: FieldValue.serverTimestamp(),
    })

    const leaderboardRef = db.collection('leaderboard')
    const playerSnap = await leaderboardRef
      .where('mobile', '==', cleanMobile)
      .limit(1)
      .get()

    let newScore = points

    if (playerSnap.empty) {
      await leaderboardRef.add({
        name: cleanName,
        mobile: cleanMobile,
        score: points,
      })
    } else {
      const playerDoc = playerSnap.docs[0]
      const currentScore = Number(playerDoc.data().score) || 0
      newScore = currentScore + points
      await playerDoc.ref.update({
        score: FieldValue.increment(points),
      })
    }

    return {
      found: true,
      correct: true,
      pointsAwarded: points,
      alreadyAnswered: false,
      tooSlow: false,
      tabSwitched: false,
      elapsedSeconds,
      speedTier,
      correctIndex: question.correctIndex,
      correctAnswer,
      newScore,
      persisted: true,
    }
  } catch (error) {
    console.error('Failed to persist quiz score:', error)
    return {
      found: true,
      correct: true,
      pointsAwarded: points,
      alreadyAnswered: false,
      tooSlow: false,
      tabSwitched: false,
      elapsedSeconds,
      speedTier,
      correctIndex: question.correctIndex,
      correctAnswer,
      newScore: null,
      persisted: false,
    }
  }
}
