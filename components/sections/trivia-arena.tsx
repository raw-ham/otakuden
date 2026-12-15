'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  Flame,
  RefreshCw,
  ShieldAlert,
  Swords,
  XCircle,
  Zap,
} from 'lucide-react'
import type { PublicAnimeQuestion } from '@/lib/anime-questions'

type SpeedTier = 'SHINOBI_REFLEX' | 'CHUNIN_PACE' | 'LATE_STRIKE' | 'TIMED_OUT' | 'TAB_VOID'

interface GradeResponse {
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

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const
const DEFAULT_TIME_LIMIT = 15

const SPEED_TIER_LABEL: Record<SpeedTier, string> = {
  SHINOBI_REFLEX: '⚡ SHINOBI REFLEX (1.5x XP)',
  CHUNIN_PACE: 'CHUNIN PACE (1.0x XP)',
  LATE_STRIKE: 'LATE STRIKE (0.5x XP)',
  TIMED_OUT: '⌛ TIME EXPIRED (0 XP)',
  TAB_VOID: '🚫 TAB SWITCH DETECTED (0 XP)',
}

export function TriviaArena() {
  const [hasStarted, setHasStarted] = useState(false)
  const [question, setQuestion] = useState<PublicAnimeQuestion | null>(null)
  const [challengeToken, setChallengeToken] = useState<string>('')
  const [timeLimit, setTimeLimit] = useState<number>(DEFAULT_TIME_LIMIT)
  const [secondsLeft, setSecondsLeft] = useState<number>(DEFAULT_TIME_LIMIT)
  const [tabSwitched, setTabSwitched] = useState(false)
  const [whatsappPreview, setWhatsappPreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [result, setResult] = useState<GradeResponse | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [sessionXp, setSessionXp] = useState(0)
  const [streak, setStreak] = useState(0)
  const [playerName, setPlayerName] = useState('')
  const [playerMobile, setPlayerMobile] = useState('')

  const fetchNextQuestion = useCallback(async (excludeId?: string) => {
    setHasStarted(true)
    setLoading(true)
    setSelectedIndex(null)
    setResult(null)
    setTabSwitched(false)
    try {
      const url = excludeId
        ? `/api/quiz/random?exclude=${encodeURIComponent(excludeId)}`
        : '/api/quiz/random'
      const res = await fetch(url)
      const data = (await res.json()) as {
        question?: PublicAnimeQuestion
        challengeToken?: string
        timeLimitSeconds?: number
        whatsappText?: string
      }
      if (data.question) {
        const limit = data.timeLimitSeconds ?? DEFAULT_TIME_LIMIT
        setQuestion(data.question)
        setChallengeToken(data.challengeToken ?? '')
        setTimeLimit(limit)
        setSecondsLeft(limit)
        setWhatsappPreview(data.whatsappText ?? '')
      }
    } finally {
      setLoading(false)
    }
  }, [])

  // Countdown timer while question is active
  useEffect(() => {
    if (loading || !question || result || secondsLeft <= 0) return

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, Number((prev - 0.1).toFixed(1))))
    }, 100)

    return () => window.clearInterval(timer)
  }, [loading, question, result, secondsLeft])

  // Anti-AI tab-switch / window-blur detection during active question
  useEffect(() => {
    if (loading || !question || result || secondsLeft <= 0) return

    const markTabSwitch = () => {
      if (document.hidden || !document.hasFocus()) {
        setTabSwitched(true)
      }
    }

    document.addEventListener('visibilitychange', markTabSwitch)
    window.addEventListener('blur', markTabSwitch)
    return () => {
      document.removeEventListener('visibilitychange', markTabSwitch)
      window.removeEventListener('blur', markTabSwitch)
    }
  }, [loading, question, result, secondsLeft])

  const handleAnswer = async (index: number) => {
    if (!question || submitting || result) return

    setSelectedIndex(index)
    setSubmitting(true)
    try {
      const res = await fetch('/api/quiz/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: question.id,
          answerIndex: index,
          challengeToken,
          tabSwitched,
          name: playerName.trim() || undefined,
          mobile: playerMobile.trim() || undefined,
        }),
      })
      const data = (await res.json()) as GradeResponse
      setResult(data)
      if (data.correct && data.pointsAwarded > 0 && !data.tooSlow && !data.tabSwitched) {
        setSessionXp((prev) => prev + data.pointsAwarded)
        setStreak((prev) => prev + 1)
      } else {
        setStreak(0)
      }
    } finally {
      setSubmitting(false)
    }
  }

  const timerPct = Math.max(0, Math.min(100, (secondsLeft / timeLimit) * 100))
  const isUrgent = secondsLeft <= 5 && secondsLeft > 0
  const isTimedOut = secondsLeft <= 0 && !result

  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#fcf8f8] py-14 text-[#1c1b1b] sm:py-20">
      <div className="pointer-events-none absolute inset-0 halftone-bg opacity-45" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#d91f26] px-3.5 py-1 font-label-caps text-xs uppercase tracking-widest text-[#fcf8f8] shadow-[4px_4px_0_0_#1c1b1b]">
              <Swords className="size-3.5 text-[#fec32b]" aria-hidden="true" />
              <span>クイズ // ANTI-AI SPEED DUEL</span>
            </div>
            <h1 className="font-headline text-4xl uppercase leading-none tracking-wider text-[#1c1b1b] sm:text-6xl">
              ANIME{' '}
              <span className="text-[#d91f26] drop-shadow-[3px_3px_0_#1c1b1b]">
                ARENA
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {streak > 0 && (
              <div className="border-4 border-[#1c1b1b] bg-[#d91f26] px-4 py-2 font-headline text-xl uppercase tracking-wider text-[#fcf8f8] shadow-[4px_4px_0_0_#1c1b1b]">
                <Flame className="mr-1.5 inline size-5 text-[#fec32b]" aria-hidden="true" />
                {streak}x STREAK
              </div>
            )}
            <div className="border-4 border-[#1c1b1b] bg-[#fec32b] px-4 py-2 font-headline text-xl uppercase tracking-wider text-[#1c1b1b] shadow-[4px_4px_0_0_#1c1b1b]">
              <Zap className="mr-1.5 inline size-5" aria-hidden="true" />
              SESSION XP: {sessionXp}
            </div>
          </div>
        </div>

        {/* Fair-Play Rules Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-4 border-[#1c1b1b] bg-[#1c1b1b] px-4 py-2.5 text-[#fcf8f8]">
          <span className="font-label-caps text-[11px] uppercase tracking-wider text-[#fec32b]">
            ⚡ 15s HARD TIMER · ≤4.5s = 1.5x XP · NO COPY-PASTE · NO TAB SWITCHING
          </span>
          {tabSwitched && !result && (
            <span className="inline-flex items-center gap-1.5 bg-[#d91f26] px-2.5 py-0.5 font-label-caps text-[11px] uppercase tracking-wider text-[#fcf8f8]">
              <ShieldAlert className="size-3.5" />
              TAB SWITCH DETECTED (0 XP)
            </span>
          )}
        </div>

        {/* Optional Player Identity Sync Bar */}
        <div className="mb-8 grid grid-cols-1 gap-4 border-4 border-[#1c1b1b] bg-[#f6f3f2] p-4 shadow-[6px_6px_0_0_#1c1b1b] sm:grid-cols-2">
          <div>
            <label
              htmlFor="duel-name"
              className="block font-label-caps text-[11px] uppercase tracking-widest text-[#5d3f3d]"
            >
              FIGHTER NAME (OPTIONAL FOR SYNC)
            </label>
            <input
              id="duel-name"
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="e.g. Aiko Tanaka"
              className="mt-1.5 w-full border-2 border-[#1c1b1b] bg-[#fcf8f8] px-3 py-2 font-body text-sm font-bold text-[#1c1b1b] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="duel-mobile"
              className="block font-label-caps text-[11px] uppercase tracking-widest text-[#5d3f3d]"
            >
              WHATSAPP / MOBILE (FOR LEADERBOARD XP)
            </label>
            <input
              id="duel-mobile"
              type="text"
              value={playerMobile}
              onChange={(e) => setPlayerMobile(e.target.value)}
              placeholder="e.g. 919876543210"
              className="mt-1.5 w-full border-2 border-[#1c1b1b] bg-[#fcf8f8] px-3 py-2 font-mono text-sm font-bold text-[#1c1b1b] focus:outline-none"
            />
          </div>
        </div>

        {/* Question Card (copy-protected) */}
        <motion.div
          key={!hasStarted ? 'gate' : (question?.id ?? 'loading')}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          onCopy={(e) => e.preventDefault()}
          className="comic-panel select-none bg-[#fcf8f8] p-6 sm:p-8"
        >
          {!hasStarted ? (
            <div className="py-8 text-center">
              <span className="brush-stroke-bg inline-block px-4 py-1 font-label-caps text-xs uppercase tracking-widest text-[#fcf8f8]">
                TIMER PAUSED // FAIR-PLAY GATE
              </span>
              <h2 className="mt-4 font-headline text-3xl uppercase tracking-wide text-[#1c1b1b] sm:text-4xl">
                READY TO START YOUR 15S DUEL?
              </h2>
              <p className="mx-auto mt-2 max-w-lg font-body text-sm font-medium text-[#5d3f3d] sm:text-base">
                Your countdown does <strong>not</strong> start until you click below. Fill in your Fighter Name &amp; WhatsApp number above first if you want XP synced to the leaderboard!
              </p>
              <button
                type="button"
                onClick={() => void fetchNextQuestion()}
                className="mt-7 inline-flex items-center gap-2.5 border-4 border-[#1c1b1b] bg-[#d91f26] px-8 py-4 font-headline text-2xl uppercase tracking-wider text-[#fcf8f8] shadow-[6px_6px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:bg-[#b10015] hover:shadow-none"
              >
                <Swords className="size-6" aria-hidden="true" />
                <span>START 15S DUEL</span>
              </button>
            </div>
          ) : loading || !question ? (
            <div className="py-12 text-center font-label-caps text-sm uppercase tracking-widest text-[#5d3f3d]">
              SUMMONING RANDOM ANIME QUESTION...
            </div>
          ) : (
            <>
              {/* Countdown Progress Bar */}
              <div className="mb-5">
                <div className="mb-1.5 flex items-center justify-between font-label-caps text-xs uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className={`size-3.5 ${isUrgent ? 'animate-pulse text-[#d91f26]' : ''}`} />
                    {isTimedOut ? 'TIME EXPIRED' : `${secondsLeft.toFixed(1)}s REMAINING`}
                  </span>
                  <span className="text-[#5d3f3d]">
                    {secondsLeft > 10.5
                      ? '1.5x SHINOBI WINDOW'
                      : secondsLeft > 5.5
                        ? '1.0x CHUNIN WINDOW'
                        : '0.5x LATE WINDOW'}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden border-2 border-[#1c1b1b] bg-[#e5e2e1]">
                  <div
                    className={`h-full transition-all duration-100 ${
                      isUrgent || isTimedOut ? 'bg-[#d91f26]' : 'bg-[#fec32b]'
                    }`}
                    style={{ width: `${timerPct}%` }}
                  />
                </div>
              </div>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-4 border-[#1c1b1b] pb-4">
                <span className="brush-stroke-bg px-4 py-1 font-label-caps text-xs uppercase tracking-widest text-[#fcf8f8]">
                  {question.anime}
                </span>
                <div className="flex items-center gap-2 font-label-caps text-xs uppercase tracking-wider">
                  <span className="border-2 border-[#1c1b1b] bg-[#fec32b] px-2.5 py-1">
                    {question.difficulty}
                  </span>
                  <span className="border-2 border-[#1c1b1b] bg-[#1c1b1b] px-2.5 py-1 text-[#fcf8f8]">
                    +{question.points} BASE XP
                  </span>
                </div>
              </div>

              <h2 className="font-headline text-2xl uppercase leading-snug tracking-wide text-[#1c1b1b] sm:text-3xl">
                {question.question}
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {question.options.map((option, idx) => {
                  const isSelected = selectedIndex === idx
                  const isCorrectOption = result?.correctIndex === idx

                  let btnClasses =
                    'border-4 border-[#1c1b1b] bg-[#f6f3f2] text-[#1c1b1b] shadow-[4px_4px_0_0_#1c1b1b] hover:bg-[#fec32b] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
                  if (result) {
                    if (isCorrectOption) {
                      btnClasses =
                        'border-4 border-[#1c1b1b] bg-[#fec32b] text-[#1c1b1b] shadow-[4px_4px_0_0_#075999]'
                    } else if (isSelected && !result.correct) {
                      btnClasses =
                        'border-4 border-[#1c1b1b] bg-[#ffdad6] text-[#b10015]'
                    } else {
                      btnClasses =
                        'border-4 border-[#1c1b1b]/50 bg-[#f6f3f2] text-[#5d3f3d] opacity-70'
                    }
                  } else if (isTimedOut) {
                    btnClasses =
                      'border-4 border-[#1c1b1b]/50 bg-[#f6f3f2] text-[#5d3f3d] opacity-60 cursor-not-allowed'
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={Boolean(result) || submitting || isTimedOut}
                      onClick={() => void handleAnswer(idx)}
                      className={`flex items-center gap-3 px-4 py-3.5 text-left transition-all ${btnClasses}`}
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center border-2 border-[#1c1b1b] bg-[#1c1b1b] font-headline text-base text-[#fcf8f8]">
                        {OPTION_LABELS[idx]}
                      </span>
                      <span className="font-body text-base font-bold">
                        {option}
                      </span>
                    </button>
                  )
                })}
              </div>

              {(result || isTimedOut) && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-4 border-[#1c1b1b] bg-[#1c1b1b] p-4 text-[#fcf8f8]">
                  <div className="flex items-center gap-3">
                    {result && result.correct && !result.tooSlow && !result.tabSwitched ? (
                      <CheckCircle2 className="size-7 shrink-0 text-[#fec32b]" />
                    ) : (
                      <XCircle className="size-7 shrink-0 text-[#d91f26]" />
                    )}
                    <div>
                      <p className="font-headline text-xl uppercase tracking-wider">
                        {isTimedOut
                          ? 'TIME EXPIRED — 0 XP (NO AI LOOKUPS!)'
                          : result?.alreadyAnswered
                            ? 'ALREADY CLAIMED XP!'
                            : result?.tabSwitched
                              ? 'TAB SWITCH DETECTED — 0 XP!'
                              : result?.tooSlow
                                ? 'TOO SLOW — 0 XP!'
                                : result?.correct
                                  ? `CORRECT! +${result.pointsAwarded} XP`
                                  : `WRONG! ANSWER: ${result?.correctAnswer}`}
                      </p>
                      <p className="font-label-caps text-[11px] uppercase tracking-wider text-[#f6f3f2]/80">
                        {result?.speedTier
                          ? `${SPEED_TIER_LABEL[result.speedTier]}${
                              result.elapsedSeconds !== null
                                ? ` · ${result.elapsedSeconds}s`
                                : ''
                            }`
                          : 'Answer within 15s without switching tabs to earn XP'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => void fetchNextQuestion(question.id)}
                    className="inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#fec32b] px-5 py-2.5 font-headline text-base uppercase tracking-wider text-[#1c1b1b] shadow-[4px_4px_0_0_#d91f26] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
                  >
                    <RefreshCw className="size-4" aria-hidden="true" />
                    <span>NEXT QUESTION</span>
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>

        {/* WhatsApp Bot Payload Preview */}
        {whatsappPreview && (
          <div className="mt-8 border-4 border-[#1c1b1b] bg-[#313030] p-5 text-[#fcf8f8] shadow-[6px_6px_0_0_#1c1b1b]">
            <p className="font-label-caps text-xs uppercase tracking-widest text-[#fec32b]">
              WHATSAPP BOT MESSAGE PREVIEW (GET /api/quiz/random)
            </p>
            <pre className="mt-3 whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#f6f3f2]/90">
              {whatsappPreview}
            </pre>
          </div>
        )}
      </div>
    </section>
  )
}
