'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/',              label: 'Home' },
  { href: '/fixtures',      label: 'Fixtures' },
  { href: '/results',       label: 'Results' },
  { href: '/teams',         label: 'Teams' },
  { href: '/gallery',       label: 'Gallery' },
  { href: '/notifications', label: 'Notices' },
]

export default function Navbar({ hasLive }: { hasLive?: boolean }) {
  const pathname = usePathname()

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{
        background: 'rgba(10,10,12,0.92)',
        backdropFilter: 'blur(12px)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center h-14 gap-1">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 mr-auto no-underline"
          style={{ fontFamily: 'var(--font-head)', fontSize: 20, fontWeight: 900, color: 'var(--white)', letterSpacing: 0.5 }}
        >
          {/* Basketball icon */}
          <span
            className="relative inline-flex items-center justify-center rounded-full flex-shrink-0"
            style={{ width: 22, height: 22, background: 'var(--orange)' }}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="absolute inset-0">
              <circle cx="11" cy="11" r="11" fill="#f97316"/>
              <path d="M11 0 Q11 22 11 22" stroke="rgba(0,0,0,0.3)" strokeWidth="1.2" fill="none"/>
              <path d="M0 11 Q22 11 22 11" stroke="rgba(0,0,0,0.3)" strokeWidth="1.2" fill="none"/>
              <path d="M2 5 Q11 11 20 17" stroke="rgba(0,0,0,0.2)" strokeWidth="1" fill="none"/>
              <path d="M2 17 Q11 11 20 5" stroke="rgba(0,0,0,0.2)" strokeWidth="1" fill="none"/>
            </svg>
          </span>
          GBU <span style={{ color: 'var(--orange)' }}>HOOPS</span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase',
                  color: active ? 'var(--orange)' : 'var(--muted)',
                  textDecoration: 'none',
                  padding: '5px 12px',
                  borderRadius: 6,
                  background: active ? 'var(--orange-glow)' : 'transparent',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => {
                  if (!active) {
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--white)'
                    ;(e.currentTarget as HTMLElement).style.background = 'var(--bg3)'
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--muted)'
                    ;(e.currentTarget as HTMLElement).style.background = 'transparent'
                  }
                }}
              >
                {label}
              </Link>
            )
          })}

          {/* Live badge */}
          {hasLive && (
            <Link
              href="/"
              className="flex items-center gap-1.5 ml-1"
              style={{
                fontFamily: 'var(--font-head)',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: 'var(--live)',
                background: 'var(--live-glow)',
                border: '1px solid rgba(34,197,94,0.3)',
                padding: '3px 10px',
                borderRadius: 99,
                textDecoration: 'none',
              }}
            >
              <span
                className="pulse-dot rounded-full"
                style={{ width: 6, height: 6, background: 'var(--live)', display: 'inline-block' }}
              />
              Live
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}