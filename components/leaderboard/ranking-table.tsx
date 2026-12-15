'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Search, Zap } from 'lucide-react'
import { LeaderboardPodium } from '@/components/leaderboard/podium'
import { type RankedPlayer, useLeaderboard } from '@/lib/leaderboard'

type FilterOption = 'All players' | 'Top 3' | 'Rising stars'

const FILTER_OPTIONS: readonly FilterOption[] = [
  'All players',
  'Top 3',
  'Rising stars',
]

export function LeaderboardTable() {
  const { players, isLoading, isMock, error } = useLeaderboard()
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All players')
  const [showAll, setShowAll] = useState(false)

  const filteredPlayers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return players.filter((player) => {
      const matchesQuery =
        normalizedQuery === '' ||
        player.name.toLowerCase().includes(normalizedQuery) ||
        player.title.toLowerCase().includes(normalizedQuery)

      if (!matchesQuery) {
        return false
      }

      if (activeFilter === 'Top 3') {
        return player.rank <= 3
      }
      if (activeFilter === 'Rising stars') {
        return player.rank > 3
      }
      return true
    })
  }, [activeFilter, players, query])

  const topPlayers = useMemo(
    () => filteredPlayers.filter((player) => player.rank <= 3),
    [filteredPlayers],
  )

  const tablePlayers = useMemo(() => {
    if (activeFilter === 'Top 3') {
      return filteredPlayers
    }
    return filteredPlayers.filter((player) => player.rank > 3)
  }, [activeFilter, filteredPlayers])

  const visibleTablePlayers = showAll ? tablePlayers : tablePlayers.slice(0, 6)

  return (
    <section
      id="rankings"
      className="relative bg-[#f6f3f2] py-14 sm:py-20 border-b-[8px] border-[#1c1b1b]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Toolbar */}
        <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#1c1b1b] px-3 py-1 font-label-caps text-xs uppercase tracking-widest text-[#fec32b]">
              <Zap className="size-3.5 text-[#d91f26]" aria-hidden="true" />
              <span>ランキング · {isMock ? 'MOCK ARENA' : 'LIVE / NITRR'}</span>
            </div>
            <h2 className="font-headline text-4xl uppercase leading-none tracking-wider text-[#1c1b1b] sm:text-6xl">
              TOP OF THE{' '}
              <span className="text-[#d91f26] drop-shadow-[3px_3px_0_#1c1b1b]">
                CLAN
              </span>
            </h2>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
            {/* SCAN FIGHTER Search Input */}
            <div className="relative pt-3">
              <label
                htmlFor="scan-fighter-input"
                className="absolute left-3 top-0 z-10 bg-[#1c1b1b] px-2 py-0.5 font-label-caps text-[11px] uppercase tracking-[0.16em] text-[#fec32b]"
              >
                SCAN FIGHTER
              </label>
              <div className="flex items-center gap-2.5 border-4 border-[#1c1b1b] bg-[#fcf8f8] px-3.5 py-2.5 shadow-[4px_4px_0_0_#fec32b] focus-within:shadow-[4px_4px_0_0_#d91f26]">
                <Search
                  className="size-4 shrink-0 text-[#1c1b1b]"
                  aria-hidden="true"
                />
                <input
                  id="scan-fighter-input"
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Name or archetype..."
                  className="w-full min-w-[200px] bg-transparent font-body text-sm font-bold text-[#1c1b1b] placeholder:text-[#5d3f3d]/60 focus:outline-none sm:w-64"
                />
              </div>
            </div>

            {/* Filter Select */}
            <div className="relative pt-3">
              <label
                htmlFor="rank-filter-select"
                className="absolute left-3 top-0 z-10 bg-[#1c1b1b] px-2 py-0.5 font-label-caps text-[11px] uppercase tracking-[0.16em] text-[#fcf8f8]"
              >
                DIVISION
              </label>
              <div className="relative border-4 border-[#1c1b1b] bg-[#fcf8f8] shadow-[4px_4px_0_0_#1c1b1b]">
                <select
                  id="rank-filter-select"
                  value={activeFilter}
                  onChange={(event) =>
                    setActiveFilter(event.target.value as FilterOption)
                  }
                  className="w-full appearance-none bg-transparent py-2.5 pl-3.5 pr-10 font-label-caps text-xs uppercase tracking-wider text-[#1c1b1b] focus:outline-none sm:w-48"
                >
                  {FILTER_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#1c1b1b]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Status Banner on Error / Loading */}
        {Boolean(error) && (
          <div className="mb-8 border-4 border-[#1c1b1b] bg-[#ffdad6] px-4 py-3 font-label-caps text-xs uppercase tracking-wider text-[#b10015] shadow-[4px_4px_0_0_#1c1b1b]">
            COMMS INTERFERENCE — SHOWING CACHED / FALLBACK RANKINGS
          </div>
        )}

        {/* Top 3 Podium */}
        {topPlayers.length > 0 && (
          <div className="mb-10">
            <LeaderboardPodium players={topPlayers} />
          </div>
        )}

        {/* Ranked Table (.comic-panel) */}
        <div className="comic-panel overflow-hidden bg-[#fcf8f8]">
          {/* Header Row */}
          <div className="grid grid-cols-[64px_1fr_96px] items-center gap-3 border-b-4 border-[#1c1b1b] bg-[#1c1b1b] px-4 py-3.5 font-label-caps text-xs uppercase tracking-[0.16em] text-[#fcf8f8] sm:grid-cols-[80px_1fr_190px_120px] sm:px-6">
            <span>RANK</span>
            <span>FIGHTER IDENTITY</span>
            <span className="hidden sm:block">ARCHETYPE</span>
            <span className="text-right">SCORE</span>
          </div>

          {/* Loading State */}
          {isLoading && players.length === 0 ? (
            <div className="px-6 py-14 text-center font-label-caps text-sm uppercase tracking-widest text-[#5d3f3d]">
              SYNCING ARENA STANDINGS...
            </div>
          ) : visibleTablePlayers.length > 0 ? (
            <div>
              {visibleTablePlayers.map((player, index) => (
                <PlayerRow key={`${player.id}-${player.rank}`} player={player} index={index} />
              ))}
            </div>
          ) : (
            <div className="px-6 py-14 text-center">
              <p className="font-headline text-2xl uppercase tracking-wider text-[#1c1b1b]">
                NO FIGHTERS MATCH YOUR SCAN
              </p>
              <p className="mt-2 font-body text-sm font-medium text-[#5d3f3d]">
                Try clearing your search query or switching the division filter.
              </p>
            </div>
          )}
        </div>

        {/* View All / Collapse Toggle */}
        {tablePlayers.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#fec32b] px-6 py-3 font-headline text-base uppercase tracking-wider text-[#1c1b1b] shadow-[6px_6px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
            >
              <span>{showAll ? 'COLLAPSE' : 'VIEW ALL RANKINGS'}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function PlayerRow({ player, index }: { player: RankedPlayer; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2, delay: Math.min(index * 0.04, 0.24) }}
      className="grid grid-cols-[64px_1fr_96px] items-center gap-3 border-b-2 border-[#1c1b1b] px-4 py-3.5 transition-colors last:border-b-0 hover:bg-[#ffdf9d]/40 sm:grid-cols-[80px_1fr_190px_120px] sm:px-6"
    >
      {/* Rank Badge */}
      <div>
        <span className="inline-flex min-w-[44px] items-center justify-center border-2 border-[#1c1b1b] bg-[#f6f3f2] px-2 py-1 font-label-caps text-xs font-bold text-[#1c1b1b] shadow-[2px_2px_0_0_#1c1b1b]">
          #{String(player.rank).padStart(2, '0')}
        </span>
      </div>

      {/* Initials Avatar + Name + Masked Mobile */}
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="flex size-10 shrink-0 items-center justify-center border-2 border-[#1c1b1b] font-headline text-sm uppercase tracking-wider text-[#1c1b1b] shadow-[2px_2px_0_0_#1c1b1b]"
          style={{ backgroundColor: player.color }}
        >
          {player.initials}
        </div>
        <div className="min-w-0">
          <strong className="block truncate font-body text-base font-bold text-[#1c1b1b]">
            {player.name}
          </strong>
          <small className="block font-label-caps text-[11px] tracking-widest text-[#5d3f3d]">
            {player.mobile}
          </small>
        </div>
      </div>

      {/* Archetype */}
      <div className="hidden sm:block">
        <span className="inline-block border-2 border-[#1c1b1b] bg-[#f0edec] px-2.5 py-1 font-label-caps text-[11px] uppercase tracking-wider text-[#1c1b1b]">
          {player.title}
        </span>
      </div>

      {/* Score */}
      <div className="text-right">
        <strong className="font-headline text-xl tracking-wider text-[#d91f26] sm:text-2xl">
          {player.score.toLocaleString()}
        </strong>
      </div>
    </motion.div>
  )
}
