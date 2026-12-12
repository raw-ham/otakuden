'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Gift, Lock, Sparkles, Trophy } from 'lucide-react'

interface PrizesVaultProps {
  compact?: boolean
}

interface PrizeTier {
  badge: string
  tier: string
  title: string
  subtitle: string
  tilt: string
  accentBg: string
  accentText: string
  badgeBg: string
  badgeText: string
}

const PRIZE_TIERS: readonly PrizeTier[] = [
  {
    badge: '1ST PRIZE',
    tier: 'S-RANK RELIC',
    title: 'GRAND SHOGUN CACHE',
    subtitle:
      'Limited-edition collector figure, custom NITRR Otaku hoodie, and Champion Crown badge.',
    tilt: '-skew-y-1',
    accentBg: 'bg-[#fec32b]',
    accentText: 'text-[#1c1b1b]',
    badgeBg: 'bg-[#d91f26]',
    badgeText: 'text-[#fcf8f8]',
  },
  {
    badge: '2ND PRIZE',
    tier: 'A-RANK RELIC',
    title: 'RONIN ARSENAL',
    subtitle:
      'Premium manga box set, embroidered clan patch, and priority pass for Season 02.',
    tilt: 'skew-y-1',
    accentBg: 'bg-[#3272b4]',
    accentText: 'text-[#fcf8f8]',
    badgeBg: 'bg-[#fec32b]',
    badgeText: 'text-[#1c1b1b]',
  },
  {
    badge: '3RD PRIZE',
    tier: 'B-RANK RELIC',
    title: 'SHINOBI STASH',
    subtitle:
      'Curated anime poster pack, metallic keycaps, and official Otaku Den sticker kit.',
    tilt: '-skew-y-1',
    accentBg: 'bg-[#d91f26]',
    accentText: 'text-[#fcf8f8]',
    badgeBg: 'bg-[#fcf8f8]',
    badgeText: 'text-[#1c1b1b]',
  },
]

export function PrizesVault({ compact = false }: PrizesVaultProps) {
  return (
    <section
      id="prizes"
      className={`relative overflow-hidden border-y-[8px] border-[#1c1b1b] bg-gradient-to-br from-[#1e0a3c] via-[#6B21A8] to-[#1e0a3c] text-[#fcf8f8] ${
        compact ? 'py-12 sm:py-16' : 'py-16 sm:py-24'
      }`}
    >
      {/* Halftone Overlay */}
      <div className="pointer-events-none absolute inset-0 halftone-bg opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Heading + Oni Mask Artifact */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#fec32b] px-3.5 py-1 font-label-caps text-xs uppercase tracking-widest text-[#1c1b1b] shadow-[4px_4px_0_0_#1c1b1b]">
              <Gift className="size-3.5" aria-hidden="true" />
              <span>景品 // REWARDS VAULT</span>
            </div>

            <h2 className="font-headline text-4xl uppercase leading-[0.9] tracking-wider text-[#fcf8f8] drop-shadow-[5px_5px_0_#1c1b1b] sm:text-6xl">
              GOODIES FOR{' '}
              <span className="text-[#fec32b]">THE BRAVE.</span>
            </h2>

            <p className="mt-4 max-w-xl font-body text-base font-medium leading-relaxed text-[#f6f3f2]/90 sm:text-lg">
              Top finishers at the end of Season 01 unlock physical loot drops,
              clan relics, and bragging rights across NITRR.
            </p>

            {/* LOADING VAULT Comic Callout */}
            <div className="mt-6 inline-flex flex-wrap items-center gap-3 border-4 border-[#1c1b1b] bg-[#1c1b1b] px-4 py-2.5 shadow-[6px_6px_0_0_#fec32b]">
              <Lock className="size-4 text-[#fec32b]" aria-hidden="true" />
              <span className="font-label-caps text-xs uppercase tracking-[0.2em] text-[#fec32b]">
                LOADING VAULT // DROP REVEAL SOON
              </span>
              <span className="inline-block size-2.5 animate-pulse rounded-full bg-[#d91f26]" />
            </div>
          </div>

          {/* Oni Mask Relic in .comic-panel-inner */}
          {!compact && (
            <div className="lg:col-span-5">
              <div className="comic-panel-inner relative rotate-1 bg-[#1c1b1b] p-2">
                <div className="relative overflow-hidden border-4 border-[#1c1b1b] bg-[#1e0a3c]">
                  <img
                    src="/oni-mask.png"
                    alt="Oni mask prize artifact"
                    className="aspect-[4/3] w-full object-cover contrast-115"
                  />
                  <div className="flex items-center justify-between border-t-4 border-[#1c1b1b] bg-[#fcf8f8] px-4 py-2 text-[#1c1b1b]">
                    <span className="font-label-caps text-xs uppercase tracking-widest">
                      ARTIFACT // ONI MASK
                    </span>
                    <span className="font-headline text-sm uppercase tracking-wider text-[#d91f26]">
                      鬼 · 01
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {compact && (
            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <div className="comic-panel-inner w-full max-w-xs bg-[#1c1b1b] p-1.5">
                <div className="relative overflow-hidden border-2 border-[#1c1b1b]">
                  <img
                    src="/oni-mask.png"
                    alt="Oni mask prize artifact"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
              <Link
                href="/prizes"
                className="inline-flex items-center gap-2 border-4 border-[#1c1b1b] bg-[#fec32b] px-5 py-3 font-headline text-base uppercase tracking-wider text-[#1c1b1b] shadow-[6px_6px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                <span>INSPECT PRIZE VAULT</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>

        {/* 3 Tilted Reward Cards */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
          {PRIZE_TIERS.map((prize, index) => (
            <motion.article
              key={prize.badge}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20, delay: index * 0.08 }}
              className={`relative border-[8px] border-[#f6f3f2] p-6 pb-12 shadow-[10px_10px_0_0_#1c1b1b] ${prize.tilt} ${prize.accentBg} ${prize.accentText}`}
            >
              {/* Corner Starburst Tier Badge */}
              <div
                className={`starburst absolute -right-4 -top-6 flex size-20 items-center justify-center p-2 text-center font-headline text-xs uppercase leading-tight tracking-wider shadow-md ${prize.badgeBg} ${prize.badgeText}`}
              >
                {prize.badge}
              </div>

              <div className="flex items-center gap-2 font-label-caps text-xs uppercase tracking-[0.18em] opacity-85">
                <Trophy className="size-4 shrink-0" aria-hidden="true" />
                <span>{prize.tier}</span>
              </div>

              <p className="mt-4 font-body text-sm font-bold leading-relaxed sm:text-base">
                {prize.subtitle}
              </p>

              {/* Overlapping Skewed Nameplate at -bottom-5 */}
              <div className="absolute -bottom-5 left-4 right-4 -skew-x-6 border-4 border-[#1c1b1b] bg-[#1c1b1b] px-4 py-2.5 text-[#fcf8f8] shadow-[4px_4px_0_0_#fec32b]">
                <div className="skew-x-6 flex items-center justify-between gap-2">
                  <h3 className="font-headline text-lg uppercase tracking-wider">
                    {prize.title}
                  </h3>
                  <Sparkles
                    className="size-4 shrink-0 text-[#fec32b]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
