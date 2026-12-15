'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export interface ArenaContextValue {
  isOpen: boolean
  openArena: () => void
  closeArena: () => void
}

const ArenaContext = createContext<ArenaContextValue | null>(null)

export function ArenaProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  const openArena = useCallback(() => setIsOpen(true), [])
  const closeArena = useCallback(() => setIsOpen(false), [])

  const value = useMemo<ArenaContextValue>(
    () => ({ isOpen, openArena, closeArena }),
    [isOpen, openArena, closeArena],
  )

  return <ArenaContext.Provider value={value}>{children}</ArenaContext.Provider>
}

export function useArena(): ArenaContextValue {
  const ctx = useContext(ArenaContext)
  if (!ctx) {
    throw new Error('useArena must be used within an ArenaProvider')
  }
  return ctx
}
