import { NextRequest, NextResponse } from 'next/server'
import {
  WEB_TIME_LIMIT_SECONDS,
  gradeAndAwardAnswer,
  verifyChallengeToken,
} from '@/lib/quiz-server'

interface AnswerBody {
  questionId?: unknown
  answerIndex?: unknown
  challengeToken?: unknown
  tabSwitched?: unknown
  mobile?: unknown
  name?: unknown
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AnswerBody

    if (typeof body.questionId !== 'string' || !body.questionId.trim()) {
      return NextResponse.json({ error: 'Missing questionId' }, { status: 400 })
    }

    const answerIndex = Number(body.answerIndex)
    if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 3) {
      return NextResponse.json(
        { error: 'answerIndex must be an integer between 0 and 3' },
        { status: 400 },
      )
    }

    let issuedAt: number | undefined
    if (typeof body.challengeToken === 'string' && body.challengeToken.trim()) {
      const verified = verifyChallengeToken(body.challengeToken.trim())
      if (!verified || verified.questionId !== body.questionId.trim()) {
        return NextResponse.json(
          { error: 'Invalid or tampered challenge token' },
          { status: 400 },
        )
      }
      issuedAt = verified.issuedAt
    }

    const result = await gradeAndAwardAnswer({
      questionId: body.questionId.trim(),
      answerIndex,
      mobile: typeof body.mobile === 'string' ? body.mobile : undefined,
      name: typeof body.name === 'string' ? body.name : undefined,
      issuedAt,
      maxSeconds: WEB_TIME_LIMIT_SECONDS,
      tabSwitched: Boolean(body.tabSwitched),
    })

    if (!result.found) {
      return NextResponse.json({ error: 'Question not found' }, { status: 404 })
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('Quiz answer error:', error)
    return NextResponse.json(
      { error: 'Failed to grade quiz answer' },
      { status: 500 },
    )
  }
}
