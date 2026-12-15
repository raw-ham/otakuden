'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCw, Sparkles } from 'lucide-react'

export interface WheelSegment {
  index: number
  label: string
  tier: string
  detail: string
}

/**
 * Clockwise from top (12 o'clock) on /prize-wheel.jpg:
 * 0: Crown | 1: Oni Mask | 2: Katana | 3: Trophy
 * 4: Gift Box | 5: Scroll | 6: Star | 7: Crystal
 */
export const WHEEL_SEGMENTS: readonly WheelSegment[] = [
  {
    index: 0,
    label: 'GRAND SHOGUN CROWN',
    tier: 'S-RANK DROP',
    detail: 'Top-tier collector figure + Champion Crown badge.',
  },
  {
    index: 1,
    label: 'ONI MASK RELIC',
    tier: 'MYTHIC DROP',
    detail: 'Limited-run NITRR Otaku Oni Mask collectible.',
  },
  {
    index: 2,
    label: 'CRIMSON KATANA KEYCAP',
    tier: 'A-RANK DROP',
    detail: 'Custom artisan mechanical keycap + clan sticker.',
  },
  {
    index: 3,
    label: 'SEASON 01 TROPHY',
    tier: 'S-RANK DROP',
    detail: 'Engraved OTAKUS / DEN podium medal & shoutout.',
  },
  {
    index: 4,
    label: 'MYSTERY LOOT BOX',
    tier: 'SURPRISE DROP',
    detail: 'Curated anime merch bundle unlocked at finale.',
  },
  {
    index: 5,
    label: 'MANGA BOX SCROLL',
    tier: 'A-RANK DROP',
    detail: 'Hand-picked manga volume + bookmark pack.',
  },
  {
    index: 6,
    label: '+500 BONUS XP',
    tier: 'ARENA BOOST',
    detail: 'Instant seasonal leaderboard boost on check-in.',
  },
  {
    index: 7,
    label: 'SHINOBI PASS',
    tier: 'VIP ACCESS',
    detail: 'Priority entry & front-row pass for Season 02.',
  },
]

const SEGMENT_ANGLE = 360 / WHEEL_SEGMENTS.length

function normalizeSegmentIndex(index: number): number {
  const len = WHEEL_SEGMENTS.length
  return ((Math.floor(index) % len) + len) % len
}

export interface PrizeWheelProps {
  /** Deterministic segment index (0-7) where the wheel will land. */
  targetIndex?: number
  /** Optional async resolver (e.g. API / eligibility check) returning the target index (0-7). */
  resolveTargetIndex?: () => Promise<number> | number
}

const DEFAULT_TARGET_INDEX = Number.isFinite(
  Number(process.env.NEXT_PUBLIC_WHEEL_TARGET_INDEX),
)
  ? normalizeSegmentIndex(Number(process.env.NEXT_PUBLIC_WHEEL_TARGET_INDEX))
  : 0

export function PrizeWheel({
  targetIndex = DEFAULT_TARGET_INDEX,
  resolveTargetIndex,
}: PrizeWheelProps) {
  const [rotation, setRotation] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const [pendingIndex, setPendingIndex] = useState<number | null>(null)
  const [winner, setWinner] = useState<WheelSegment | null>(null)

  const handleSpin = async () => {
    if (isSpinning) return

    setWinner(null)
    setIsSpinning(true)

    const resolved = resolveTargetIndex
      ? await resolveTargetIndex()
      : targetIndex
    const finalIndex = normalizeSegmentIndex(resolved)

    const extraTurns = 6 * 360
    const targetMod = (360 - finalIndex * SEGMENT_ANGLE) % 360
    const currentMod = ((rotation % 360) + 360) % 360
    const delta = (targetMod - currentMod + 360) % 360

    setPendingIndex(finalIndex)
    setRotation((prev) => prev + extraTurns + delta)
  }

  const handleSpinComplete = () => {
    if (!isSpinning) return
    setIsSpinning(false)
    if (pendingIndex !== null) {
      setWinner(WHEEL_SEGMENTS[pendingIndex] ?? null)
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
        {/* Fixed Comic Pointer Arrow */}
        <motion.div
          aria-hidden="true"
          animate={isSpinning ? { rotate: [0, -10, 8, -6, 0] } : { rotate: 0 }}
          transition={
            isSpinning
              ? { repeat: Infinity, duration: 0.28, ease: 'easeInOut' }
              : { duration: 0.2 }
          }
          className="absolute -top-4 left-1/2 z-30 -translate-x-1/2 drop-shadow-[0_4px_0_#1c1b1b]"
        >
          <svg
            width="42"
            height="42"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21 39L5 8H37L21 39Z"
              fill="#d91f26"
              stroke="#1c1b1b"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle cx="21" cy="14" r="4" fill="#fec32b" stroke="#1c1b1b" strokeWidth="2.5" />
          </svg>
        </motion.div>

        {/* Circular Comic Wheel Container */}
        <div className="relative aspect-square w-full overflow-hidden rounded-full border-[8px] border-[#1c1b1b] bg-[#1e0a3c] shadow-[10px_10px_0_0_#1c1b1b]">
          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 4.2, ease: [0.12, 0.88, 0.22, 1] }}
            onAnimationComplete={handleSpinComplete}
            className="h-full w-full will-change-transform"
          >
            <img
              src="/prize-wheel.jpg"
              alt="Comic-book anime prize wheel"
              className="h-full w-full scale-[1.16] object-cover select-none"
              draggable={false}
            />
          </motion.div>
        </div>
      </div>

      {/* Spin CTA */}
      <button
        type="button"
        onClick={handleSpin}
        disabled={isSpinning}
        className="mt-6 inline-flex items-center gap-2.5 border-4 border-[#1c1b1b] bg-[#fec32b] px-7 py-3.5 font-headline text-xl uppercase tracking-wider text-[#1c1b1b] shadow-[6px_6px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none disabled:cursor-not-allowed disabled:opacity-75"
      >
        <RotateCw
          className={`size-5 ${isSpinning ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
        <span>
          {isSpinning
            ? 'SPINNING...'
            : winner
              ? 'SPIN AGAIN'
              : 'SPIN THE WHEEL'}
        </span>
      </button>

      {/* Landed Reward Callout */}
      {winner && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="mt-5 w-full max-w-sm border-4 border-[#1c1b1b] bg-[#fcf8f8] p-4 text-[#1c1b1b] shadow-[6px_6px_0_0_#fec32b]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="stamp bg-[#fcf8f8] px-2 py-0.5 text-xs">
              UNLOCKED!
            </span>
            <span className="font-label-caps text-[11px] uppercase tracking-widest text-[#d91f26]">
              {winner.tier}
            </span>
          </div>
          <h3 className="mt-2 flex items-center gap-2 font-headline text-2xl uppercase tracking-wide text-[#1c1b1b]">
            <Sparkles className="size-5 shrink-0 text-[#d91f26]" aria-hidden="true" />
            <span>{winner.label}</span>
          </h3>
          <p className="mt-1 font-body text-sm font-medium text-[#5d3f3d]">
            {winner.detail}
          </p>
        </motion.div>
      )}
    </div>
  )
}
