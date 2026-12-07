import { useEffect, useState } from 'react'
import { useAuth } from 'react-oidc-context'
import { Button, Input } from 'serious-component-library'
import { SettingsButton } from '../components/SettingsButton'
import { ThemeToggle } from '../components/ThemeToggle'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getMyShares, shareCard, unshareCard } from '../lib/shareRepository'
import { getMyHandle, lookupHandle, setMyHandle as saveHandle } from '../lib/userRepository'
import type { CardShare } from '../types/cardShare'
import styles from './Settings.module.css'

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong'
}

export function Settings() {
  useDocumentTitle(
    'Settings • SMART Goal Crafter',
    'Manage your account sharing and appearance settings for SMART Goal Crafter.',
    '/settings',
  )

  const auth = useAuth()

  const [myHandle, setMyHandle] = useState<string | null>(null)
  const [handleDraft, setHandleDraft] = useState('')
  const [handleSaveError, setHandleSaveError] = useState<string | null>(null)
  const [isSavingHandle, setIsSavingHandle] = useState(false)

  const [myShares, setMyShares] = useState<CardShare[]>([])
  const [recipientHandleDraft, setRecipientHandleDraft] = useState('')
  const [shareError, setShareError] = useState<string | null>(null)
  const [isSharing, setIsSharing] = useState(false)
  const [isLookingUp, setIsLookingUp] = useState(false)
  const [lookupResult, setLookupResult] = useState<'found' | 'not-found' | null>(null)

  useEffect(() => {
    if (auth.isLoading || !auth.isAuthenticated) return
    const token = auth.user?.access_token
    if (!token) return
    let cancelled = false
    getMyHandle(token).then((handle) => { if (!cancelled) setMyHandle(handle) }).catch(() => {})
    getMyShares(token).then((shares) => { if (!cancelled) setMyShares(shares) }).catch(() => {})
    return () => {
      cancelled = true
    }
  }, [auth.isLoading, auth.isAuthenticated, auth.user])

  async function handleSaveHandle() {
    const token = auth.user?.access_token
    if (!token) return
    setIsSavingHandle(true)
    setHandleSaveError(null)
    try {
      const saved = await saveHandle(token, handleDraft.trim())
      setMyHandle(saved)
      setHandleDraft('')
    } catch (err) {
      setHandleSaveError(errorMessage(err))
    } finally {
      setIsSavingHandle(false)
    }
  }

  async function handleLookup() {
    const token = auth.user?.access_token
    if (!token || !recipientHandleDraft.trim()) return
    setIsLookingUp(true)
    setShareError(null)
    try {
      const exists = await lookupHandle(token, recipientHandleDraft.trim())
      setLookupResult(exists ? 'found' : 'not-found')
    } catch (err) {
      setShareError(errorMessage(err))
    } finally {
      setIsLookingUp(false)
    }
  }

  async function handleShare() {
    const token = auth.user?.access_token
    if (!token) return
    setIsSharing(true)
    setShareError(null)
    try {
      await shareCard(token, recipientHandleDraft.trim())
      setMyShares(await getMyShares(token))
      setRecipientHandleDraft('')
      setLookupResult(null)
    } catch (err) {
      setShareError(errorMessage(err))
    } finally {
      setIsSharing(false)
    }
  }

  async function handleUnshare(recipientHandle: string) {
    const token = auth.user?.access_token
    if (!token) return
    try {
      await unshareCard(token, recipientHandle)
      setMyShares(await getMyShares(token))
    } catch (err) {
      setShareError(errorMessage(err))
    }
  }

  return (
    <>
      <SettingsButton />
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.kicker}>Make it yours,</p>
          <h1 className={styles.heading}>Settings</h1>

          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>Appearance</h2>
            <ThemeToggle />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionHeading}>Sharing</h2>
            {!auth.isAuthenticated ? (
              <div className={styles.signInPrompt}>
                <p className={styles.statusText}>Sign in to pick a User Id and share your card.</p>
                <Button size="sm" onClick={() => auth.signinPopup()}>
                  Sign in
                </Button>
              </div>
            ) : myHandle === null ? (
              <div className={styles.sharingBlock}>
                <p className={styles.helperText}>Pick a User Id so friends can find you.</p>
                <div className={styles.sharingForm}>
                  <Input size="sm" placeholder="your_userid" value={handleDraft} onChange={(e) => setHandleDraft(e.target.value)} />
                  <Button size="sm" onClick={() => void handleSaveHandle()} disabled={isSavingHandle || !handleDraft.trim()}>
                    Save
                  </Button>
                </div>
                {handleSaveError && <p className={styles.errorText}>{handleSaveError}</p>}
              </div>
            ) : (
              <div className={styles.sharingBlock}>
                <p className={styles.helperText}>Your User Id: {myHandle}</p>
                <div className={styles.sharingForm}>
                  <Input
                    size="sm"
                    placeholder="friend_userid"
                    value={recipientHandleDraft}
                    onChange={(e) => {
                      setRecipientHandleDraft(e.target.value)
                      setLookupResult(null)
                    }}
                  />
                  <Button size="sm" variant="outline" onClick={() => void handleLookup()} disabled={isLookingUp || !recipientHandleDraft.trim()}>
                    Look up
                  </Button>
                  <Button size="sm" onClick={() => void handleShare()} disabled={lookupResult !== 'found' || isSharing}>
                    Share
                  </Button>
                </div>
                {lookupResult === 'not-found' && <p className={styles.errorText}>No account found with that User Id.</p>}
                {shareError && <p className={styles.errorText}>{shareError}</p>}
                {myShares.length > 0 ? (
                  <ul className={styles.sharesList}>
                    {myShares.map((share) => (
                      <li key={share.recipientSub} className={styles.sharesListItem}>
                        <span>{share.recipientHandle}</span>
                        <Button size="sm" variant="ghost" onClick={() => void handleUnshare(share.recipientHandle)}>
                          Un-share
                        </Button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.statusText}>You haven't shared your card with anyone yet.</p>
                )}
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  )
}
