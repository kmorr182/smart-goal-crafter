import { useEffect, useState } from 'react'
import { Button } from 'serious-component-library'
import type { Badge } from '../../types/badge'
import { BADGES } from '../../data/badges'
import { generateBadgeImageFile } from '../../lib/badgeImage'
import styles from './BadgeShareControls.module.css'

export interface BadgeShareControlsProps {
  badge: Badge
}

const SITE_URL = 'https://smartgoalcrafter.com'

/** Share controls for one earned badge, reused by both the celebration overlay and the
 * Achievements page's "share again" action. Web Share API (with the generated image attached)
 * is the primary path where supported; the manual fallbacks mirror ShareGoal.tsx's existing
 * email/X mechanisms, plus a new Facebook intent. */
export function BadgeShareControls({ badge }: BadgeShareControlsProps) {
  const info = BADGES[badge.badgeType]
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    let objectUrl: string | null = null
    generateBadgeImageFile(
      { label: info.label, year: badge.earnedYear, themeColor: info.themeColor },
      `${badge.badgeType}-${badge.earnedYear}.png`,
    )
      .then((file) => {
        if (cancelled) return
        objectUrl = URL.createObjectURL(file)
        setImageFile(file)
        setImageUrl(objectUrl)
      })
      .catch(() => {
        // Image generation failed (e.g. canvas unsupported). The buttons below simply stay
        // disabled/inert until it resolves; nothing else to recover here.
      })
    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [badge.badgeType, badge.earnedYear, info.label, info.themeColor])

  const shareText = `I just earned the "${info.label}" badge on Goal Bingo!`
  const canShareFile = Boolean(imageFile) && typeof navigator.canShare === 'function' && navigator.canShare({ files: [imageFile as File] })

  async function handleShare() {
    if (!imageFile) return
    try {
      await navigator.share({ files: [imageFile], title: info.label, text: shareText })
    } catch {
      // Share sheet was cancelled or declined. The fallback buttons aren't shown in this
      // branch, but nothing needs undoing either way.
    }
  }

  function handleDownload() {
    if (!imageUrl) return
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = `${badge.badgeType}-${badge.earnedYear}.png`
    link.click()
  }

  function handleEmail() {
    const body = `${shareText}\n\n${SITE_URL}`
    window.location.href = `mailto:?subject=${encodeURIComponent(info.label)}&body=${encodeURIComponent(body)}`
  }

  function handleTweet() {
    const text = `${shareText}\n\n${SITE_URL}`
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  function handleFacebook() {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE_URL)}`, '_blank', 'noopener,noreferrer')
  }

  if (canShareFile) {
    return (
      <div className={styles.row}>
        <Button size="sm" onClick={() => void handleShare()}>
          Share
        </Button>
      </div>
    )
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <Button size="sm" variant="outline" disabled={!imageUrl} onClick={handleDownload}>
          Download image
        </Button>
        <Button size="sm" variant="outline" onClick={handleEmail}>
          Email
        </Button>
        <Button size="sm" variant="outline" onClick={handleTweet}>
          Share on X
        </Button>
        <Button size="sm" variant="outline" onClick={handleFacebook}>
          Share on Facebook
        </Button>
      </div>
      <p className={styles.note}>Download the image to attach it — Facebook/X links can't carry it automatically.</p>
    </div>
  )
}
