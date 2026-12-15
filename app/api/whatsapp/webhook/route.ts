import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase-admin'
import { formatQuestionForWhatsApp, toPublicQuestion } from '@/lib/anime-questions'
import {
  WHATSAPP_TIME_LIMIT_SECONDS,
  gradeAndAwardAnswer,
  pickRandomQuestion,
} from '@/lib/quiz-server'

const LETTER_TO_INDEX: Record<string, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
  '1': 0,
  '2': 1,
  '3': 2,
  '4': 3,
}

async function sendWhatsAppReply(to: string, text: string): Promise<void> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID
  if (!token || !phoneNumberId) {
    return
  }

  await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { body: text },
    }),
  })
}

export async function GET(request: NextRequest) {
  const mode = request.nextUrl.searchParams.get('hub.mode')
  const token = request.nextUrl.searchParams.get('hub.verify_token')
  const challenge = request.nextUrl.searchParams.get('hub.challenge')

  const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN
  if (mode === 'subscribe' && expectedToken && token === expectedToken) {
    return new NextResponse(challenge ?? '', { status: 200 })
  }

  return NextResponse.json({ error: 'Verification failed' }, { status: 403 })
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    const entry = payload?.entry?.[0]
    const change = entry?.changes?.[0]?.value
    const message = change?.messages?.[0]
    const contactName = change?.contacts?.[0]?.profile?.name as string | undefined

    if (!message || message.type !== 'text') {
      return NextResponse.json({ status: 'ignored' })
    }

    const from = String(message.from ?? '')
    const text = String(message.text?.body ?? '').trim()
    const upper = text.toUpperCase()

    if (!from) {
      return NextResponse.json({ status: 'ignored' })
    }

    const hasFirebase = Boolean(
      process.env.FIREBASE_PROJECT_ID &&
        process.env.FIREBASE_CLIENT_EMAIL &&
        process.env.FIREBASE_PRIVATE_KEY,
    )

    if (upper === 'QUIZ' || upper === '!QUIZ' || upper === 'QUESTION') {
      const question = await pickRandomQuestion()
      const publicQuestion = toPublicQuestion(question)

      if (hasFirebase) {
        const db = getAdminDb()
        await db.collection('whatsapp_sessions').doc(from).set({
          questionId: question.id,
          updatedAt: Date.now(),
        })
      }

      const replyText = formatQuestionForWhatsApp(publicQuestion)
      await sendWhatsAppReply(from, replyText)
      return NextResponse.json({ status: 'question_sent', questionId: question.id })
    }

    if (upper in LETTER_TO_INDEX) {
      if (!hasFirebase) {
        await sendWhatsAppReply(
          from,
          'Arena database is not configured yet. Ask an admin to set Firebase env vars.',
        )
        return NextResponse.json({ status: 'no_db' })
      }

      const db = getAdminDb()
      const sessionSnap = await db.collection('whatsapp_sessions').doc(from).get()
      const activeQuestionId = sessionSnap.data()?.questionId as string | undefined
      const issuedAt = sessionSnap.data()?.updatedAt as number | undefined

      if (!activeQuestionId) {
        await sendWhatsAppReply(from, 'No active question! Send *QUIZ* to get a random anime question.')
        return NextResponse.json({ status: 'no_active_question' })
      }

      const result = await gradeAndAwardAnswer({
        questionId: activeQuestionId,
        answerIndex: LETTER_TO_INDEX[upper],
        mobile: from,
        name: contactName,
        issuedAt,
        maxSeconds: WHATSAPP_TIME_LIMIT_SECONDS,
      })

      await db.collection('whatsapp_sessions').doc(from).delete()

      const timeNote =
        result.elapsedSeconds !== null ? ` (${result.elapsedSeconds}s)` : ''

      const reply = result.alreadyAnswered
        ? `You already claimed XP for this question! Send *QUIZ* for a fresh one.`
        : result.tooSlow
          ? `⌛ *TOO SLOW!*${timeNote} — ${WHATSAPP_TIME_LIMIT_SECONDS}s limit exceeded (no AI lookups!). Answer: *${result.correctAnswer}*.\nSend *QUIZ* to try another!`
          : result.correct
            ? `⚡ *CORRECT!*${timeNote} +${result.pointsAwarded} XP awarded.${result.newScore !== null ? ` Total XP: *${result.newScore}*` : ''}\nSend *QUIZ* for another question!`
            : `❌ *WRONG!*${timeNote} Correct answer: *${result.correctAnswer}*.\nSend *QUIZ* to try another!`

      await sendWhatsAppReply(from, reply)
      return NextResponse.json({ status: 'graded', correct: result.correct })
    }

    await sendWhatsAppReply(
      from,
      'Welcome to *OTAKU\'S / DEN*! Send *QUIZ* to get a random anime trivia question and earn leaderboard XP.',
    )
    return NextResponse.json({ status: 'help_sent' })
  } catch (error) {
    console.error('WhatsApp webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}
