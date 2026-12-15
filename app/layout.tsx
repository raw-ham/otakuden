import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { ArenaProvider } from '@/components/comic/arena-context'
import { EnterArenaModal } from '@/components/comic/enter-arena-modal'
import { ComicFooter } from '@/components/comic/footer'
import { ComicNavbar } from '@/components/comic/navbar'
import './globals.css'

export const metadata: Metadata = {
  title: "OTAKU'S / DEN — OTAKUS NITRR Leaderboard",
  description:
    'The official comic-book anime challenge leaderboard for the OTAKUS community at NITRR University.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fcf8f8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-body min-h-screen bg-[#fcf8f8] text-[#1c1b1b] antialiased selection:bg-[#fec32b] selection:text-[#1c1b1b]">
        <ArenaProvider>
          <div className="fixed inset-0 paper-noise z-50" aria-hidden="true" />
          <ComicNavbar />
          <main className="min-h-screen">{children}</main>
          <ComicFooter />
          <EnterArenaModal />
        </ArenaProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
