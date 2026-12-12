'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDownRight, Flame, Swords, Users } from 'lucide-react'
import { useArena } from '@/components/comic/arena-context'
import { useLeaderboard } from '@/lib/leaderboard'

export function HeroSplash() {
  const { openArena } = useArena()
  const { totalCount, isLoading, isMock } = useLeaderboard()

  const displayCount = isLoading ? '...' : totalCount.toLocaleString()

  return (
    <section className="relative overflow-hidden bg-[#fcf8f8] text-[#1c1b1b] border-b-[8px] border-[#1c1b1b]">
      {/* Halftone + speed-lines comic cover texture */}
      <div className="pointer-events-none absolute inset-0 halftone-bg opacity-60" />
      <div className="pointer-events-none absolute inset-0 speed-lines opacity-20" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Manga Cover Title & Narrative Callouts */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Season Tag with Brush Stroke */}
            <div className="mb-5 inline-flex flex-wrap items-center gap-3">
              <span className="brush-stroke-bg inline-block px-5 py-1.5 font-label-caps text-xs sm:text-sm uppercase tracking-[0.2em] text-[#fcf8f8]">
                SEASON 01 // NITRR
              </span>
              <span className="inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#fec32b] px-3 py-1 font-label-caps text-xs uppercase tracking-wider text-[#1c1b1b] shadow-[4px_4px_0_0_#1c1b1b]">
                <Users className="size-3.5" aria-hidden="true" />
                <span>{displayCount} FIGHTERS</span>
                <span className="inline-block size-2 rounded-full bg-[#d91f26]" />
                <span>{isMock ? 'MOCK' : 'LIVE'}</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="-rotate-2 font-headline text-5xl uppercase leading-[0.88] tracking-wider text-[#1c1b1b] drop-shadow-[6px_6px_0_#d91f26] sm:text-7xl lg:text-8xl">
              OTAKU&apos;S
              <br />
              <span className="text-[#d91f26] drop-shadow-[6px_6px_0_#1c1b1b]">
                / DEN
              </span>
            </h1>

            {/* Two Skewed Narrative Callout Boxes */}
            <div className="mt-8 space-y-4 max-w-xl">
              <div className="-skew-x-6 border-4 border-[#1c1b1b] bg-[#fcf8f8] px-5 py-3.5 shadow-[6px_6px_0_0_#1c1b1b]">
                <p className="skew-x-6 font-body text-base font-bold leading-snug text-[#1c1b1b] sm:text-lg">
                  The official anime arena &amp; ranking board for the{' '}
                  <span className="bg-[#fec32b] px-1.5 py-0.5 text-[#1c1b1b]">
                    OTAKUS NITRR
                  </span>{' '}
                  community.
                </p>
              </div>

              <div className="skew-x-3 border-4 border-[#1c1b1b] bg-[#1c1b1b] px-5 py-3 text-[#fcf8f8] shadow-[6px_6px_0_0_#d91f26]">
                <p className="-skew-x-3 flex items-center gap-2.5 font-label-caps text-xs uppercase tracking-[0.16em] sm:text-sm">
                  <Flame className="size-4 shrink-0 text-[#fec32b]" aria-hidden="true" />
                  <span>TRIVIA DUELS · COSPLAY SHOWDOWNS · ONE CROWN</span>
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#rankings"
                className="inline-flex items-center gap-2.5 border-4 border-[#1c1b1b] bg-[#fec32b] px-6 py-3.5 font-headline text-lg uppercase tracking-wider text-[#1c1b1b] shadow-[6px_6px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                <span>VIEW RANKINGS</span>
                <ArrowDownRight className="size-5" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={openArena}
                className="inline-flex items-center gap-2.5 border-4 border-[#1c1b1b] bg-[#d91f26] px-6 py-3.5 font-headline text-lg uppercase tracking-wider text-[#fcf8f8] shadow-[6px_6px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:bg-[#b10015] hover:shadow-none"
              >
                <Swords className="size-5" aria-hidden="true" />
                <span>ENTER ARENA</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Tilted Comic Panel + Katana Relic + Speech Bubble */}
          <motion.div
            initial={{ opacity: 0, x: 24, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            className="relative lg:col-span-5"
          >
            {/* Floating Speech Bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.25 }}
              className="speech-bubble relative z-20 mb-5 ml-auto max-w-xs border-4 border-[#1c1b1b] bg-[#fcf8f8] px-5 py-3.5 shadow-[6px_6px_0_0_#1c1b1b] sm:-mb-6 sm:mr-4"
            >
              <p className="font-headline text-lg uppercase leading-tight tracking-wide text-[#1c1b1b]">
                &ldquo;CLIMB THE RANKS. CLAIM THE CROWN!&rdquo;
              </p>
              <span className="mt-1 block font-label-caps text-[11px] uppercase tracking-widest text-[#d91f26]">
                // GUILD MASTER TRANSMISSION
              </span>
            </motion.div>

            {/* Tilted Comic Panel Frame */}
            <motion.div
              whileHover={{ rotate: 0, y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="comic-panel relative rotate-2 bg-[#1c1b1b] p-3"
            >
              <div className="relative overflow-hidden border-4 border-[#1c1b1b] bg-[#f6f3f2]">
                <img
                  src="/katana-relic.png"
                  alt="Katana relic resting on manga-textured paper"
                  className="aspect-[4/3] w-full object-cover contrast-110"
                />
                <div className="flex items-center justify-between border-t-4 border-[#1c1b1b] bg-[#fec32b] px-4 py-2">
                  <span className="font-label-caps text-xs uppercase tracking-widest text-[#1c1b1b]">
                    RELIC // 01 · KATANA
                  </span>
                  <span className="font-headline text-sm uppercase tracking-wider text-[#d91f26]">
                    剣 · OTAKUS
                  </span>
                </div>
              </div>

              {/* Corner Stamp */}
              <div className="stamp pointer-events-none absolute -bottom-4 -left-4 bg-[#fcf8f8] px-3 py-1 font-headline text-sm uppercase tracking-widest text-[#d91f26]">
                NITRR OFFICIAL
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
