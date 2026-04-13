import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import { getHomeData } from '@/lib/api'
import { PinnedBanner } from '@/components/UI'

export const metadata: Metadata = {
  title: 'GBU Hoops — Basketball Tournament',
  description: 'Live scores, fixtures, results and gallery for GBU Basketball Tournament',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fetch minimal data for layout-level components (live badge + pinned banner)
  let hasLive = false
  let pinned = null
  try {
    const data = await getHomeData()
    hasLive = !!data.live_match
    pinned  = data.pinned_notification
  } catch {}

  return (
    <html lang="en">
      <body>
        <Navbar hasLive={hasLive} />
        {pinned && <PinnedBanner title={pinned.title} body={pinned.body} />}
        <main>{children}</main>
        <footer
          style={{
            borderTop: '1px solid var(--border)',
            padding: '28px 24px',
            textAlign: 'center',
            fontFamily: 'var(--font-head)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            color: 'var(--muted)',
          }}
        >
          GBU Basketball Tournament &nbsp;·&nbsp; Gautam Buddha University &nbsp;·&nbsp; All rights reserved
        </footer>
      </body>
    </html>
  )
}