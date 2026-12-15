import { NextRequest, NextResponse } from 'next/server'
import { formatQuestionForWhatsApp, toPublicQuestion } from '@/lib/anime-questions'
import {
  WEB_TIME_LIMIT_SECONDS,
  createChallengeToken,
  pickRandomQuestion,
} from '@/lib/quiz-server'

export async function GET(request: NextRequest) {
  try {
    const excludeId = request.nextUrl.searchParams.get('exclude')
    const question = await pickRandomQuestion(excludeId)
    const publicQuestion = toPublicQuestion(question)
    const challengeToken = createChallengeToken(question.id)

    return NextResponse.json({
      question: publicQuestion,
      challengeToken,
      timeLimitSeconds: WEB_TIME_LIMIT_SECONDS,
      whatsappText: formatQuestionForWhatsApp(publicQuestion),
    })
  } catch (error) {
    console.error('Random quiz error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch random anime question' },
      { status: 500 },
    )
  }
}
