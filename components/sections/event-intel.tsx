'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bolt,
  MessageSquare,
  Radio,
  ShieldCheck,
  Swords,
  Target,
} from 'lucide-react'
import { useArena } from '@/components/comic/arena-context'

interface EventIntelProps {
  compact?: boolean
}

interface IntelRule {
  code: string
  title: string
  detail: string
}

const ARENA_RULES: readonly IntelRule[] = [
  {
    code: '01',
    title: 'LIVE TRIVIA & QUEST SCORING',
    detail:
      'Points are awarded across weekly anime trivia drops, speed-round challenges, and community mini-events hosted by OTAKUS NITRR.',
  },
  {
    code: '02',
    title: 'WHATSAPP & ARENA SYNC',
    detail:
      'Registrations and match scores sync directly from the official OTAKUS NITRR WhatsApp guild channel into the Firebase leaderboard.',
  },
  {
    code: '03',
    title: 'MASKED PRIVACY PROTOCOL',
    detail:
      'Only your handle, archetype, and masked comms suffix (•••• XXXX) are displayed publicly on the ranking board.',
  },
]

export function EventIntel({ compact = false }: EventIntelProps) {
  const { openArena } = useArena()

  return (
    <section
      id="intel"
      className={`relative overflow-hidden bg-[#fcf8f8] text-[#1c1b1b] ${
        compact ? 'py-12 sm:py-16' : 'py-16 sm:py-24'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 halftone-bg opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#3272b4] px-3.5 py-1 font-label-caps text-xs uppercase tracking-widest text-[#fcf8f8] shadow-[4px_4px_0_0_#1c1b1b]">
              <Radio className="size-3.5 text-[#fec32b]" aria-hidden="true" />
              <span>情報 // EVENT INTEL &amp; DOSSIER</span>
            </div>
            <h2 className="font-headline text-4xl uppercase leading-none tracking-wider text-[#1c1b1b] sm:text-6xl">
              ARENA{' '}
              <span className="text-[#d91f26] drop-shadow-[3px_3px_0_#1c1b1b]">
                MANIFESTO
              </span>
            </h2>
          </div>

          {compact && (
            <Link
              href="/intel"
              className="inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#fcf8f8] px-5 py-2.5 font-headline text-base uppercase tracking-wider text-[#1c1b1b] shadow-[5px_5px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:bg-[#fec32b] hover:shadow-none"
            >
              <span>FULL INTEL DOSSIER</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Manifesto Panel (-skew-x-1) + Community Dossier */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Manifesto Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="-skew-x-1 border-[8px] border-[#1c1b1b] bg-[#fcf8f8] p-6 shadow-[12px_12px_0_0_#1c1b1b] sm:p-8">
              <div className="skew-x-1">
                <div className="mb-6 flex items-center justify-between border-b-4 border-[#1c1b1b] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center border-4 border-[#1c1b1b] bg-[#fec32b] text-[#1c1b1b]">
                      <Bolt className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-label-caps text-[11px] uppercase tracking-[0.18em] text-[#5d3f3d]">
                        DIRECTIVE // SEASON 01
                      </span>
                      <h3 className="font-headline text-2xl uppercase tracking-wider text-[#1c1b1b]">
                        RULES OF ENGAGEMENT
                      </h3>
                    </div>
                  </div>
                  <span className="hidden border-2 border-[#1c1b1b] bg-[#1c1b1b] px-2.5 py-1 font-label-caps text-xs uppercase tracking-widest text-[#fec32b] sm:inline-block">
                    NITRR OTAKUS
                  </span>
                </div>

                {/* Crimson Left-Border Rules */}
                <div className="space-y-5">
                  {(compact ? ARENA_RULES.slice(0, 2) : ARENA_RULES).map(
                    (rule) => (
                      <div
                        key={rule.code}
                        className="border-l-[6px] border-[#d91f26] bg-[#f6f3f2] px-4 py-3.5"
                      >
                        <div className="flex items-center gap-2 font-label-caps text-xs uppercase tracking-[0.18em] text-[#d91f26]">
                          <span>RULE {rule.code}</span>
                          <span>//</span>
                          <span className="text-[#1c1b1b]">{rule.title}</span>
                        </div>
                        <p className="mt-1.5 font-body text-sm font-medium leading-relaxed text-[#1c1b1b] sm:text-base">
                          {rule.detail}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Community Dossier + Scoring & WhatsApp Sync + Enter Arena CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="comic-panel bg-[#1c1b1b] p-6 text-[#fcf8f8]">
              <div className="flex items-center justify-between border-b-2 border-[#fcf8f8]/20 pb-3">
                <span className="font-label-caps text-xs uppercase tracking-[0.18em] text-[#fec32b]">
                  COMMUNITY DOSSIER
                </span>
                <ShieldCheck
                  className="size-5 text-[#fec32b]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 font-headline text-3xl uppercase tracking-wider text-[#fcf8f8]">
                OTAKUS NITRR
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-[#f6f3f2]/85 sm:text-base">
                Built for anime fans, manga readers, and trivia tacticians at
                NIT Raipur. Every quiz night, watch party, and bracket battle
                feeds into one unified seasonal leaderboard.
              </p>

              {!compact && (
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="border-2 border-[#fcf8f8]/30 bg-[#313030] p-3">
                    <div className="flex items-center gap-2 font-label-caps text-[11px] uppercase tracking-wider text-[#fec32b]">
                      <Target className="size-3.5" aria-hidden="true" />
                      <span>SCORING ENGINE</span>
                    </div>
                    <p className="mt-1 font-body text-xs text-[#f6f3f2]/80">
                      Cumulative season XP + bonus streaks for podium finishes.
                    </p>
                  </div>
                  <div className="border-2 border-[#fcf8f8]/30 bg-[#313030] p-3">
                    <div className="flex items-center gap-2 font-label-caps text-[11px] uppercase tracking-wider text-[#fec32b]">
                      <MessageSquare className="size-3.5" aria-hidden="true" />
                      <span>WHATSAPP SYNC</span>
                    </div>
                    <p className="mt-1 font-body text-xs text-[#f6f3f2]/80">
                      Submit comms via Enter Arena to link with guild mods.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="button"
                  onClick={openArena}
                  className="inline-flex w-full items-center justify-center gap-2.5 border-4 border-[#fcf8f8] bg-[#d91f26] px-6 py-3.5 font-headline text-lg uppercase tracking-wider text-[#fcf8f8] shadow-[6px_6px_0_0_#fec32b] transition-all hover:translate-x-1 hover:translate-y-1 hover:bg-[#b10015] hover:shadow-none"
                >
                  <Swords className="size-5" aria-hidden="true" />
                  <span>ENTER ARENA</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
