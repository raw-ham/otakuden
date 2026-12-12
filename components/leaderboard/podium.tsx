'use client'

import { motion } from 'framer-motion'
import { Crown, Shield, Sparkles } from 'lucide-react'
import type { RankedPlayer } from '@/lib/leaderboard'

interface LeaderboardPodiumProps {
  players: RankedPlayer[]
}

interface RankTheme {
  bg: string
  text: string
  subtext: string
  badgeBg: string
  badgeText: string
  shadow: string
  tilt: string
  order: string
  kanji: string
  label: string
}

const RANK_THEMES: Record<number, RankTheme> = {
  1: {
    bg: 'bg-[#fec32b]',
    text: 'text-[#1c1b1b]',
    subtext: 'text-[#1c1b1b]/80',
    badgeBg: 'bg-[#d91f26]',
    badgeText: 'text-[#fcf8f8]',
    shadow: 'shadow-[12px_12px_0_0_#d91f26]',
    tilt: 'md:-mt-6 z-20',
    order: 'order-1 md:order-2',
    kanji: '壱',
    label: 'CURRENT CHAMPION',
  },
  2: {
    bg: 'bg-[#3272b4]',
    text: 'text-[#fcf8f8]',
    subtext: 'text-[#fcf8f8]/85',
    badgeBg: 'bg-[#fec32b]',
    badgeText: 'text-[#1c1b1b]',
    shadow: 'shadow-[10px_10px_0_0_#fec32b]',
    tilt: 'md:-rotate-2 z-10',
    order: 'order-2 md:order-1',
    kanji: '弐',
    label: 'VANGUARD #2',
  },
  3: {
    bg: 'bg-[#d91f26]',
    text: 'text-[#fcf8f8]',
    subtext: 'text-[#fcf8f8]/85',
    badgeBg: 'bg-[#fcf8f8]',
    badgeText: 'text-[#1c1b1b]',
    shadow: 'shadow-[10px_10px_0_0_#fec32b]',
    tilt: 'md:rotate-2 z-10',
    order: 'order-3 md:order-3',
    kanji: '参',
    label: 'CHALLENGER #3',
  },
}

const DEFAULT_THEME: RankTheme = RANK_THEMES[3]

export function LeaderboardPodium({ players }: LeaderboardPodiumProps) {
  if (players.length === 0) {
    return null
  }

  return (
    <div className="relative overflow-hidden border-[8px] border-[#1c1b1b] bg-[#1c1b1b] halftone-dark px-4 py-10 sm:px-8 sm:py-14 border-b-[8px]">
      {/* Section Header */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-3">
          <span className="border-4 border-[#fcf8f8] bg-[#d91f26] px-3 py-1 font-label-caps text-xs uppercase tracking-widest text-[#fcf8f8] shadow-[4px_4px_0_0_#fec32b]">
            TOP 03 // S-RANK
          </span>
          <h3 className="font-headline text-2xl uppercase tracking-wider text-[#fcf8f8] sm:text-3xl">
            APEX PODIUM
          </h3>
        </div>
        <span className="font-label-caps text-xs uppercase tracking-[0.2em] text-[#fec32b]">
          王座 · HALL OF CHAMPIONS
        </span>
      </div>

      {/* Overlapping Staggered Top 3 Cards */}
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-4 lg:gap-6 md:pt-6">
        {players.slice(0, 3).map((player, index) => {
          const theme = RANK_THEMES[player.rank] ?? DEFAULT_THEME
          const isFirst = player.rank === 1

          return (
            <motion.article
              key={`${player.id}-${player.rank}`}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
                delay: index * 0.08,
              }}
              className={`relative flex flex-col justify-between border-[8px] border-[#1c1b1b] p-6 ${theme.bg} ${theme.text} ${theme.shadow} ${theme.tilt} ${theme.order}`}
            >
              {/* Watermark Kanji */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 right-3 select-none font-serif text-8xl font-bold leading-none opacity-15"
              >
                {theme.kanji}
              </span>

              {/* Top Row: Starburst Rank Badge + Icon */}
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`starburst flex size-14 shrink-0 items-center justify-center font-headline text-xl tracking-wider ${theme.badgeBg} ${theme.badgeText}`}
                  >
                    #{player.rank}
                  </div>
                  <div>
                    <span
                      className={`block font-label-caps text-[11px] uppercase tracking-[0.18em] ${theme.subtext}`}
                    >
                      {theme.label}
                    </span>
                    <h4 className="mt-0.5 font-headline text-2xl uppercase leading-none tracking-wide sm:text-3xl">
                      {player.name}
                    </h4>
                  </div>
                </div>

                {isFirst ? (
                  <Crown
                    className="size-7 shrink-0 text-[#1c1b1b]"
                    aria-hidden="true"
                  />
                ) : player.rank === 2 ? (
                  <Shield
                    className="size-6 shrink-0 opacity-90"
                    aria-hidden="true"
                  />
                ) : (
                  <Sparkles
                    className="size-6 shrink-0 opacity-90"
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Middle: Archetype & Masked Mobile */}
              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-2 border-y-4 border-[#1c1b1b] bg-[#fcf8f8]/20 px-3 py-2">
                <span className="font-label-caps text-xs font-bold uppercase tracking-wider">
                  {player.title}
                </span>
                <span className="font-label-caps text-xs tracking-widest opacity-90">
                  {player.mobile}
                </span>
              </div>

              {/* Bottom: Score */}
              <div className="relative z-10 mt-6 flex items-end justify-between">
                <div>
                  <span
                    className={`block font-label-caps text-[10px] uppercase tracking-[0.2em] ${theme.subtext}`}
                  >
                    POWER LEVEL
                  </span>
                  <strong className="font-headline text-4xl leading-none tracking-wider sm:text-5xl">
                    {player.score.toLocaleString()}
                  </strong>
                </div>

                <span className="border-2 border-[#1c1b1b] bg-[#fcf8f8] px-2.5 py-1 font-label-caps text-xs font-bold text-[#1c1b1b]">
                  {player.initials}
                </span>
              </div>
            </motion.article>
          )
        })}
      </div>
    </div>
  )
}
