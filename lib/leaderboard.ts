'use client'

import { useMemo } from 'react'
import useSWR from 'swr'

export interface LeaderboardApiPlayer {
  id: string
  name: string
  mobile: string
  score: number
}

export interface RankedPlayer extends LeaderboardApiPlayer {
  rank: number
  initials: string
  color: string
  title: string
}

export interface UseLeaderboardResult {
  players: RankedPlayer[]
  totalCount: number
  isLoading: boolean
  isMock: boolean
  error: unknown
}

export const mockPlayers: RankedPlayer[] = [
  {
    id: 'mock-1',
    rank: 1,
    name: 'Aiko Tanaka',
    mobile: '•••• 4821',
    score: 9840,
    title: 'Sakura Vanguard',
    color: '#d91f26',
    initials: 'AT',
  },
  {
    id: 'mock-2',
    rank: 2,
    name: 'Ren Ishikawa',
    mobile: '•••• 1108',
    score: 9310,
    title: 'Void Walker',
    color: '#3272b4',
    initials: 'RI',
  },
  {
    id: 'mock-3',
    rank: 3,
    name: 'Mika Sato',
    mobile: '•••• 7742',
    score: 8875,
    title: 'Moonlit Ronin',
    color: '#fec32b',
    initials: 'MS',
  },
  {
    id: 'mock-4',
    rank: 4,
    name: 'Yuki Nakamura',
    mobile: '•••• 2951',
    score: 8420,
    title: 'Spirit Caller',
    color: '#075999',
    initials: 'YN',
  },
  {
    id: 'mock-5',
    rank: 5,
    name: 'Kai Mori',
    mobile: '•••• 6390',
    score: 7990,
    title: 'Iron Alchemist',
    color: '#6b21a8',
    initials: 'KM',
  },
  {
    id: 'mock-6',
    rank: 6,
    name: 'Hana Watanabe',
    mobile: '•••• 5204',
    score: 7650,
    title: 'Star Seeker',
    color: '#b10015',
    initials: 'HW',
  },
  {
    id: 'mock-7',
    rank: 7,
    name: 'Sora Fujimoto',
    mobile: '•••• 8426',
    score: 7280,
    title: 'Crimson Blade',
    color: '#d91f26',
    initials: 'SF',
  },
  {
    id: 'mock-8',
    rank: 8,
    name: 'Jun Hayashi',
    mobile: '•••• 3137',
    score: 6910,
    title: 'Dawn Keeper',
    color: '#313030',
    initials: 'JH',
  },
]

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return name.trim().slice(0, 2).toUpperCase() || 'OT'
}

async function fetcher(url: string): Promise<LeaderboardApiPlayer[]> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Leaderboard fetch failed with status ${response.status}`)
  }
  const data: unknown = await response.json()
  if (!Array.isArray(data)) {
    throw new Error('Invalid leaderboard payload')
  }
  return data as LeaderboardApiPlayer[]
}

export function useLeaderboard(): UseLeaderboardResult {
  const isMock = process.env.NEXT_PUBLIC_USE_MOCK === 'true'
  const {
    data: firebasePlayers,
    error,
    isLoading,
  } = useSWR<LeaderboardApiPlayer[]>(
    isMock ? null : '/api/leaderboard',
    fetcher,
    { revalidateOnFocus: false },
  )

  const players = useMemo<RankedPlayer[]>(() => {
    if (isMock) {
      return mockPlayers
    }

    if (firebasePlayers && firebasePlayers.length > 0) {
      return firebasePlayers.map((player, index) => {
        const template = mockPlayers[index % mockPlayers.length]
        return {
          ...player,
          rank: index + 1,
          initials: computeInitials(player.name),
          color: template.color,
          title: template.title,
        }
      })
    }

    if (isLoading) {
      return []
    }

    return [mockPlayers[0]]
  }, [firebasePlayers, isLoading, isMock])

  return {
    players,
    totalCount: players.length,
    isLoading: isMock ? false : isLoading,
    isMock,
    error,
  }
}
