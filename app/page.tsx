import { HeroSplash } from '@/components/leaderboard/hero-splash'
import { LeaderboardTable } from '@/components/leaderboard/ranking-table'
import { EventIntel } from '@/components/sections/event-intel'
import { PrizesVault } from '@/components/sections/prizes-vault'

export default function Home() {
  return (
    <>
      <HeroSplash />
      <LeaderboardTable />
      <PrizesVault compact />
      <EventIntel compact />
    </>
  )
}
