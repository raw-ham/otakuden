import type { Metadata } from 'next'
import { PrizesVault } from '@/components/sections/prizes-vault'

export const metadata: Metadata = {
  title: "Prizes Vault | OTAKU'S / DEN",
  description:
    'Season 01 rewards, collector relics, and tier drops for the top OTAKUS NITRR leaderboard contenders.',
}

export default function PrizesPage() {
  return <PrizesVault />
}
