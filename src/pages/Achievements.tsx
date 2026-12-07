import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { useAuth } from 'react-oidc-context'
import { Button, Icon } from 'serious-component-library'
import { SettingsButton } from '../components/SettingsButton'
import { BadgeShareControls } from '../components/badge-celebration/BadgeShareControls'
import { BADGES } from '../data/badges'
import { getAllBadges } from '../lib/badgeRepository'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import type { Badge } from '../types/badge'
import styles from './Achievements.module.css'

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong'
}

function groupByYear(badges: Badge[]): [number, Badge[]][] {
  const byYear = new Map<number, Badge[]>()
  for (const badge of badges) {
    const group = byYear.get(badge.earnedYear) ?? []
    group.push(badge)
    byYear.set(badge.earnedYear, group)
  }
  return [...byYear.entries()].sort((a, b) => b[0] - a[0])
}

export function Achievements() {
  useDocumentTitle(
    'Achievements • SMART Goal Crafter',
    "Every badge you've earned on Goal Bingo, grouped by year.",
    '/achievements',
  )

  const auth = useAuth()
  const [badges, setBadges] = useState<Badge[] | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    if (auth.isLoading || !auth.isAuthenticated) {
      setIsLoading(false)
      return
    }
    const token = auth.user?.access_token
    if (!token) {
      setLoadError('Could not read your sign-in session.')
      setIsLoading(false)
      return
    }

    let cancelled = false
    setIsLoading(true)
    getAllBadges(token)
      .then((loaded) => {
        if (!cancelled) setBadges(loaded)
      })
      .catch((err) => {
        if (!cancelled) setLoadError(errorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [auth.isLoading, auth.isAuthenticated, auth.user])

  const yearGroups = badges ? groupByYear(badges) : []

  return (
    <>
      <SettingsButton />
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.kicker}>Look how far you've come,</p>
          <h1 className={styles.heading}>Achievements</h1>
          <p className={styles.subhead}>Every badge you've earned on Goal Bingo, grouped by year.</p>

          {!auth.isAuthenticated ? (
            <div className={styles.signInPrompt}>
              <p className={styles.statusText}>Sign in to see the badges you've earned.</p>
              <Button size="sm" onClick={() => auth.signinPopup()}>
                Sign in
              </Button>
            </div>
          ) : isLoading ? (
            <p className={styles.statusText}>Loading your achievements…</p>
          ) : loadError ? (
            <p className={styles.statusText}>{loadError} Please refresh the page to try again.</p>
          ) : yearGroups.length === 0 ? (
            <p className={styles.statusText}>No badges yet — complete a line on your Goal Bingo card to earn your first one.</p>
          ) : (
            <div className={styles.years}>
              {yearGroups.map(([year, yearBadges]) => (
                <section key={year} className={styles.yearSection}>
                  <h2 className={styles.yearHeading}>{year}</h2>
                  <div className={styles.badgeGrid}>
                    {yearBadges.map((badge) => {
                      const info = BADGES[badge.badgeType]
                      return (
                        <div key={badge.badgeId} className={styles.badgeCard}>
                          <div
                            className={styles.badgeIcon}
                            style={{ '--badge-color': `var(--ruk-color-tile-${info.themeColor})` } as CSSProperties}
                          >
                            <Icon name={info.icon} size={28} />
                          </div>
                          <div className={styles.badgeLabel}>{info.label}</div>
                          <p className={styles.badgeDescription}>{info.description}</p>
                          <BadgeShareControls badge={badge} />
                        </div>
                      )
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
