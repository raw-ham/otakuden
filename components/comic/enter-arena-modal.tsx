'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Send, ShieldAlert, X } from 'lucide-react'
import { useArena } from './arena-context'

const CLAN_ARCHETYPES = [
  'Sakura Vanguard',
  'Void Walker',
  'Moonlit Ronin',
  'Spirit Caller',
  'Iron Alchemist',
  'Crimson Blade',
] as const

interface FormErrors {
  name?: string
  mobile?: string
  archetype?: string
}

export function EnterArenaModal() {
  const { isOpen, closeArena } = useArena()
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [archetype, setArchetype] = useState<string>(CLAN_ARCHETYPES[0])
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeArena()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, closeArena])

  const resetAndClose = () => {
    setSubmitted(false)
    setErrors({})
    closeArena()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}

    if (name.trim().length < 2) {
      nextErrors.name = 'Enter your fighter name (at least 2 characters).'
    }

    const digits = mobile.replace(/\D/g, '')
    if (digits.length < 10 && mobile.trim().length < 5) {
      nextErrors.mobile = 'Enter a 10-digit WhatsApp number or comms handle.'
    }

    if (!archetype) {
      nextErrors.archetype = 'Select your clan archetype.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enter-arena-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1b1b]/80 p-4 backdrop-blur-[2px]"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              resetAndClose()
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="comic-panel relative w-full max-w-lg bg-[#fcf8f8] p-6 sm:p-8"
          >
        <div className="halftone-bg pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute -right-4 -top-4 z-20 flex h-11 w-11 items-center justify-center border-4 border-[#1c1b1b] bg-[#fec32b] text-[#1c1b1b] shadow-[4px_4px_0_0_#1c1b1b] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
        >
          <X className="size-6 stroke-[3]" />
        </button>

        <div className="relative z-10">
          <div className="mb-6">
            <span className="brush-stroke-bg inline-block px-4 py-1 font-label-caps text-xs">
              TRANSMISSION PROTOCOL // NITRR
            </span>
            <h2
              id="enter-arena-title"
              className="font-headline mt-3 text-4xl tracking-wide text-[#1c1b1b] sm:text-5xl"
            >
              ENTER THE <span className="text-[#d91f26]">ARENA</span>
            </h2>
            <p className="mt-1 text-sm font-medium text-[#5d3f3d]">
              Register your callsign for upcoming OTAKUS NITRR quizzes, watch parties, and ranked drops.
            </p>
          </div>

          {submitted ? (
            <div className="animate-pop-scale border-4 border-[#1c1b1b] bg-[#f6f3f2] p-6 shadow-[6px_6px_0_0_#1c1b1b]">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-7 shrink-0 text-[#075999]" />
                <div>
                  <span className="stamp mb-2 text-base">SUMMONED!</span>
                  <h3 className="font-headline text-2xl text-[#1c1b1b]">
                    TRANSMISSION LOGGED FOR {name.trim().toUpperCase()}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5d3f3d]">
                    Your dossier (<strong className="text-[#1c1b1b]">{archetype}</strong>) is queued. Official leaderboard entries sync automatically once NITRR OTAKUS coordinators verify your WhatsApp group &amp; event check-in.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setName('')
                  setMobile('')
                  resetAndClose()
                }}
                className="mt-6 w-full border-4 border-[#1c1b1b] bg-[#fec32b] py-3 font-headline text-xl tracking-wider text-[#1c1b1b] shadow-[4px_4px_0_0_#1c1b1b] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                RETURN TO DEN
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="relative">
                <label
                  htmlFor="arena-otaku-name"
                  className="font-label-caps absolute -top-3 left-3 z-10 bg-[#1c1b1b] px-2.5 py-0.5 text-xs text-[#fcf8f8]"
                >
                  OTAKU NAME
                </label>
                <input
                  id="arena-otaku-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aiko Tanaka"
                  className="w-full border-4 border-[#1c1b1b] bg-[#fcf8f8] px-4 pb-3 pt-4 font-body text-base font-bold text-[#1c1b1b] placeholder:font-normal placeholder:text-[#916f6b] focus:shadow-[4px_4px_0_0_#fec32b] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-bold text-[#b10015]">
                    <ShieldAlert className="size-3.5 shrink-0" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="relative">
                <label
                  htmlFor="arena-mobile"
                  className="font-label-caps absolute -top-3 left-3 z-10 bg-[#1c1b1b] px-2.5 py-0.5 text-xs text-[#fcf8f8]"
                >
                  MOBILE / COMMS
                </label>
                <input
                  id="arena-mobile"
                  type="text"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit WhatsApp or @handle"
                  className="w-full border-4 border-[#1c1b1b] bg-[#fcf8f8] px-4 pb-3 pt-4 font-mono text-sm font-bold text-[#1c1b1b] placeholder:font-normal placeholder:text-[#916f6b] focus:shadow-[4px_4px_0_0_#fec32b] focus:outline-none"
                />
                {errors.mobile && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-bold text-[#b10015]">
                    <ShieldAlert className="size-3.5 shrink-0" />
                    {errors.mobile}
                  </p>
                )}
              </div>

              <div className="relative">
                <label
                  htmlFor="arena-archetype"
                  className="font-label-caps absolute -top-3 left-3 z-10 bg-[#1c1b1b] px-2.5 py-0.5 text-xs text-[#fcf8f8]"
                >
                  CLAN ARCHETYPE
                </label>
                <select
                  id="arena-archetype"
                  value={archetype}
                  onChange={(e) => setArchetype(e.target.value)}
                  className="w-full border-4 border-[#1c1b1b] bg-[#fcf8f8] px-4 pb-3 pt-4 font-body text-base font-bold text-[#1c1b1b] focus:shadow-[4px_4px_0_0_#fec32b] focus:outline-none"
                >
                  {CLAN_ARCHETYPES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.archetype && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-bold text-[#b10015]">
                    <ShieldAlert className="size-3.5 shrink-0" />
                    {errors.archetype}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="comic-burst flex w-full items-center justify-center gap-2 bg-[#d91f26] px-6 py-4 font-headline text-2xl tracking-wider text-[#fcf8f8] transition-transform hover:scale-[1.02] hover:bg-[#b10015] active:scale-[0.98]"
                >
                  <span>DISPATCH TRANSMISSION</span>
                  <Send className="size-5 stroke-[2.5]" />
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  )
}
