'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useArena } from './arena-context'

const NAV_LINKS = [
  { href: '/', label: 'RANKINGS' },
  { href: '/arena', label: 'ARENA' },
  { href: '/prizes', label: 'PRIZES' },
  { href: '/intel', label: 'INTEL' },
] as const

export function ComicNavbar() {
  const pathname = usePathname()
  const { openArena } = useArena()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname?.startsWith(href) ?? false
  }

  return (
    <header className="sticky top-0 z-40 bg-[#313030] text-[#fcf8f8] border-b-[8px] border-[#1c1b1b] shadow-[0_8px_0_0_#1c1b1b]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <div className="h-12 w-12 shrink-0 overflow-hidden border-4 border-[#1c1b1b] bg-[#fcf8f8] shadow-[4px_4px_0_0_#1c1b1b] transition-transform group-hover:-rotate-3">
            <img
              src="/shinobi-crest.png"
              alt="OTAKU'S / DEN Shinobi Crest"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-2xl tracking-wider text-[#d91f26] drop-shadow-[2px_2px_0_#1c1b1b] sm:text-3xl">
              OTAKU&apos;S <span className="text-[#fec32b]">/</span> DEN
            </span>
            <span className="font-label-caps text-[10px] leading-none text-[#f6f3f2]/85 sm:text-xs">
              NITRR ANIME COMMUNITY
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label-caps relative py-1.5 transition-all hover:skew-x-[-2deg] hover:text-[#fec32b] ${
                  active
                    ? 'border-b-4 border-[#fec32b] text-[#fec32b]'
                    : 'border-b-4 border-transparent text-[#fcf8f8]'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openArena}
            className="hidden -skew-x-6 items-center gap-1.5 border-4 border-[#1c1b1b] bg-[#d91f26] px-4 py-2 font-headline text-lg tracking-wider text-[#fcf8f8] shadow-[4px_4px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:bg-[#b10015] hover:shadow-none sm:inline-flex"
          >
            <span className="skew-x-6 inline-flex items-center gap-1.5">
              ENTER ARENA
              <ArrowUpRight className="size-4 stroke-[3]" />
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border-4 border-[#1c1b1b] bg-[#fcf8f8] text-[#1c1b1b] shadow-[4px_4px_0_0_#1c1b1b] transition-all active:translate-x-1 active:translate-y-1 active:shadow-none md:hidden"
          >
            {mobileOpen ? <X className="size-6 stroke-[3]" /> : <Menu className="size-6 stroke-[3]" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t-4 border-[#1c1b1b] bg-[#313030] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-label-caps flex items-center justify-between border-4 border-[#1c1b1b] px-4 py-3 shadow-[4px_4px_0_0_#1c1b1b] ${
                    active
                      ? 'bg-[#fec32b] text-[#1c1b1b]'
                      : 'bg-[#1c1b1b] text-[#fcf8f8] hover:text-[#fec32b]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              )
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                openArena()
              }}
              className="mt-1 flex w-full items-center justify-center gap-2 border-4 border-[#1c1b1b] bg-[#d91f26] px-4 py-3 font-headline text-xl tracking-wider text-[#fcf8f8] shadow-[4px_4px_0_0_#1c1b1b] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              ENTER ARENA
              <ArrowUpRight className="size-5 stroke-[3]" />
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
