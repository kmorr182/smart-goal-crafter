import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Button, Icon } from 'serious-component-library'
import type { Badge } from '../../types/badge'
import { BADGES } from '../../data/badges'
import { BadgeShareControls } from './BadgeShareControls'
import styles from './BadgeCelebration.module.css'

export interface BadgeCelebrationProps {
  badges: Badge[]
  onClose: () => void
}

/** Full-screen celebration shown right when one or more badges are newly earned. Renders every
 * badge from the triggering event at once, stacking (e.g. a line that's both a shape badge and
 * a category badge) is expected, not an edge case to special-case away. Built here rather than
 * in the component library: the only existing overlay primitive, Popover, is non-modal and
 * trigger-anchored, and this is a single-app use case. */
export function BadgeCelebration({ badges, onClose }: BadgeCelebrationProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeButtonRef.current?.focus()
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (badges.length === 0) return null

  return createPortal(
    <div className={styles.backdrop}>
      <div className={styles.panel} role="dialog" aria-modal="true" aria-label="Badge earned">
        <Button
          ref={closeButtonRef}
          size="sm"
          variant="ghost"
          iconOnly
          icon="close"
          aria-label="Close"
          className={styles.closeButton}
          onClick={onClose}
        />
        <h2 className={styles.heading}>{badges.length > 1 ? `You earned ${badges.length} badges!` : 'You earned a badge!'}</h2>
        <div className={styles.badgeList}>
          {badges.map((badge) => {
            const info = BADGES[badge.badgeType]
            return (
              <div key={badge.badgeId} className={styles.badgeCard}>
                <div className={styles.badgeIcon} style={{ '--badge-color': `var(--ruk-color-tile-${info.themeColor})` } as CSSProperties}>
                  <Icon name={info.icon} size={40} />
                </div>
                <div className={styles.badgeLabel}>{info.label}</div>
                <div className={styles.badgeYear}>{badge.earnedYear}</div>
                <p className={styles.badgeDescription}>{info.description}</p>
                <BadgeShareControls badge={badge} />
              </div>
            )
          })}
        </div>
      </div>
    </div>,
    document.body,
  )
}
