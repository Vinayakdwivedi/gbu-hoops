import { getHomeData } from '@/lib/api'
import { SectionHead, StatBox, Badge } from '@/components/UI'
import Link from 'next/link'

export const revalidate = 30

export default async function HomePage() {
  let data
  try {
    data = await getHomeData()
  } catch {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20 text-center" style={{ color: 'var(--muted)', fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>
        Could not reach the API. Make sure Django is running on port 8000.
      </div>
    )
  }

  const { tournament, live_match, next_match, recent_results, stats } = data

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      {/* ── HERO ── */}
      <div className="relative mb-12 animate-fade-up">
        {/* Glow */}
        <div
          className="absolute -top-10 left-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.1), transparent 70%)', filter: 'blur(40px)' }}
        />
        <p style={{ fontFamily: 'var(--font-head)', fontSize: 13, fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--orange)', marginBottom: 10 }}>
          🏀 Season {tournament?.year ?? new Date().getFullYear()}
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-head)',
            fontSize: 'clamp(52px, 9vw, 96px)',
            fontWeight: 900,
            lineHeight: 0.92,
            textTransform: 'uppercase',
            letterSpacing: -1,
            marginBottom: 16,
          }}
        >
          GBU<br />
          <span style={{ color: 'var(--orange)' }}>Basketball</span>
        </h1>
        <p style={{ fontSize: 16, color: 'var(--muted)', maxWidth: 440 }}>
          Live scores, fixtures, results and everything you need to follow the tournament.
        </p>

        {tournament && (
          <div className="flex flex-wrap items-center gap-5 mt-6">
            <span style={{ fontFamily: 'var(--font-head)', fontSize: 14, fontWeight: 600, letterSpacing: '0.5px', color: 'var(--muted)' }}>
              📍 <strong style={{ color: 'var(--white)' }}>{tournament.venue}</strong>
            </span>
            <span style={{ fontFamily: 'var(--font-head)', fontSize: 14, fontWeight: 600, letterSpacing: '0.5px', color: 'var(--muted)' }}>
              🏆 <strong style={{ color: 'var(--white)' }}>{tournament.name}</strong>
            </span>
            {tournament.status === 'ongoing'   && <Badge variant="live">In Progress</Badge>}
            {tournament.status === 'upcoming'  && <Badge variant="scheduled">Coming Soon</Badge>}
            {tournament.status === 'completed' && <Badge variant="done">Concluded</Badge>}
          </div>
        )}
      </div>

      {/* ── LIVE SCOREBOARD ── */}
      {live_match && (
        <div
          className="rounded-xl overflow-hidden mb-12 animate-fade-up-delay-1"
          style={{ border: '1px solid rgba(34,197,94,0.35)' }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 px-6 py-3"
            style={{ background: 'var(--live-glow)', borderBottom: '1px solid rgba(34,197,94,0.2)' }}
          >
            <Badge variant="live">Live Now</Badge>
            <span style={{ fontFamily: 'var(--font-head)', fontSize: 13, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--live)' }}>
              {live_match.round_display}
            </span>
            {live_match.venue && (
              <span className="ml-auto" style={{ fontFamily: 'var(--font-head)', fontSize: 13, fontWeight: 600, color: 'var(--muted)' }}>
                📍 {live_match.venue}
              </span>
            )}
          </div>

          {/* Score */}
          <div className="px-7 py-8" style={{ background: 'linear-gradient(135deg, var(--bg2), rgba(34,197,94,0.04))' }}>
            <div className="grid items-center gap-6" style={{ gridTemplateColumns: '1fr auto 1fr' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1 }}>
                  {live_match.team_a.name}
                </div>
                {live_match.team_a.group && (
                  <div style={{ fontFamily: 'var(--font-head)', fontSize: 12, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 4 }}>
                    Group {live_match.team_a.group}
                  </div>
                )}
              </div>

              <div className="text-center">
                <div
                  style={{
                    fontFamily: 'var(--font-head)',
                    fontSize: 'clamp(56px, 10vw, 96px)',
                    fontWeight: 900,
                    color: 'var(--live)',
                    letterSpacing: -2,
                    lineHeight: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span>{live_match.score_a}</span>
                  <span style={{ color: 'var(--muted2)', fontSize: '0.55em' }}>—</span>
                  <span>{live_match.score_b}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 6 }}>
                  {live_match.round_display}
                </div>
              </div>

              <div className="text-right">
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1 }}>
                  {live_match.team_b.name}
                </div>
                {live_match.team_b.group && (
                  <div style={{ fontFamily: 'var(--font-head)', fontSize: 12, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 4, textAlign: 'right' }}>
                    Group {live_match.team_b.group}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div
            className="text-center py-3"
            style={{ fontFamily: 'var(--font-head)', fontSize: 11, fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--muted2)', borderTop: '1px solid var(--border)' }}
          >
            ⟳ &nbsp;Page revalidates every 30 seconds
          </div>
        </div>
      )}

      {/* ── NEXT MATCH + STATS ── */}
      <div className="grid gap-6 mb-12 animate-fade-up-delay-2" style={{ gridTemplateColumns: '1fr 1fr' }}>

        {/* Next Match */}
        <div>
          <SectionHead label="Next" accent="Match" />
          <div className="rounded-xl p-6" style={{ background: 'var(--bg2)', border: '1px solid var(--border)' }}>
            {next_match ? (
              <>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 12, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12 }}>
                  Up Next · {next_match.round_display}
                </div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 26, fontWeight: 900, lineHeight: 1.15, marginBottom: 14 }}>
                  {next_match.team_a.name}
                  <span style={{ color: 'var(--muted2)', fontWeight: 700, fontSize: 18 }}> vs </span>
                  {next_match.team_b.name}
                </div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 13, fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--muted)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span>🗓 <strong style={{ color: 'var(--orange)' }}>{new Date(next_match.scheduled_datetime).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</strong></span>
                  <span>🕐 <strong style={{ color: 'var(--orange)' }}>{new Date(next_match.scheduled_datetime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</strong></span>
                  {next_match.venue && <span>📍 <strong style={{ color: 'var(--orange)' }}>{next_match.venue}</strong></span>}
                </div>
              </>
            ) : (
              <div style={{ fontFamily: 'var(--font-head)', fontSize: 14, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)' }}>
                No upcoming matches scheduled.
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div>
          <SectionHead label="At a" accent="Glance" />
          <div className="grid grid-cols-2 gap-3">
            <StatBox number={stats.total_teams}      label="Teams" />
            <StatBox number={stats.total_matches}    label="Matches" />
            <StatBox number={stats.completed_matches} label="Played" />
            <StatBox number={stats.remaining_matches} label="Remaining" />
          </div>
        </div>
      </div>

      {/* ── RECENT RESULTS ── */}
      {recent_results.length > 0 && (
        <div className="animate-fade-up-delay-3">
          <div className="flex items-baseline gap-3 mb-7">
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 30, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5, lineHeight: 1 }}>
              Recent <span style={{ color: 'var(--orange)' }}>Results</span>
            </h2>
            <Link href="/results" style={{ fontFamily: 'var(--font-head)', fontSize: 13, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--orange)', textDecoration: 'none' }}>
              View all →
            </Link>
          </div>

          <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
            {recent_results.map((match, i) => (
              <div
                key={match.id}
                className="grid items-center gap-3 px-5 py-4"
                style={{
                  gridTemplateColumns: '1fr auto 1fr auto',
                  borderBottom: i < recent_results.length - 1 ? '1px solid var(--border)' : 'none',
                  background: 'var(--bg2)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 16, fontWeight: 700, color: match.winner_id === match.team_a.id ? 'var(--orange)' : 'var(--white)' }}>
                  {match.team_a.name} {match.winner_id === match.team_a.id ? '🏆' : ''}
                </div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 20, fontWeight: 900, letterSpacing: -0.5, textAlign: 'center', minWidth: 70 }}>
                  {match.score_a} — {match.score_b}
                </div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 16, fontWeight: 700, textAlign: 'right', color: match.winner_id === match.team_b.id ? 'var(--orange)' : 'var(--white)' }}>
                  {match.winner_id === match.team_b.id ? '🏆 ' : ''}{match.team_b.name}
                </div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 11, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)', textAlign: 'right', minWidth: 72 }}>
                  {match.round_display}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}