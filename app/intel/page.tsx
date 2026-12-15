import type { Metadata } from 'next'
import { EventIntel } from '@/components/sections/event-intel'

export const metadata: Metadata = {
  title: "Event Intel | OTAKU'S / DEN",
  description:
    'Arena manifesto, scoring engine rules, WhatsApp sync protocol, and NITRR OTAKUS community dossier.',
}

export default function IntelPage() {
  return <EventIntel />
}
