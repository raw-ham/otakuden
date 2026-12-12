'use client'

import { Radio, Zap } from 'lucide-react'
import { useLeaderboard } from '@/lib/leaderboard'

export function ComicFooter() {
  const { isMock, totalCount } = useLeaderboard()

  return (
    <footer className="relative overflow-hidden border-t-[8px] border-[#1c1b1b] bg-[#313030] text-[#fcf8f8]">
      <div className="halftone-dark pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-headline text-stroke-heavy text-3xl italic tracking-wider sm:text-4xl">
            WATCH. COMPETE. CONQUER.
          </p>
          <p className="font-label-caps mt-2 text-xs text-[#f6f3f2]/80">
            OTAKU&apos;S / DEN · NITRR ANIME COMMUNITY ARENA
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div
            className={`inline-flex items-center gap-2 border-4 border-[#1c1b1b] px-3.5 py-2 shadow-[4px_4px_0_0_#1c1b1b] ${
              isMock
                ? 'bg-[#fec32b] text-[#1c1b1b]'
                : 'bg-[#075999] text-[#fcf8f8]'
            }`}
          >
            {isMock ? (
              <Zap className="size-4 shrink-0" />
            ) : (
              <Radio className="size-4 shrink-0 animate-pulse" />
            )}
            <span className="font-label-caps text-xs">
              {isMock ? 'Mock data active' : 'Firebase live'}
            </span>
            <span className="font-mono text-xs font-bold opacity-80">
              ({totalCount})
            </span>
          </div>

          <div className="border-4 border-[#1c1b1b] bg-[#1c1b1b] px-4 py-2 font-label-caps text-xs text-[#fcf8f8] shadow-[4px_4px_0_0_#d91f26]">
            © {new Date().getFullYear()} NITRR OTAKUS
          </div>
        </div>
      </div>
    </footer>
  )
}
