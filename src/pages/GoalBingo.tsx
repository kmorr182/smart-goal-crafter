import { useEffect, useState } from 'react'
import { useAuth } from 'react-oidc-context'
import { Alert, Button, Chip, ToggleSwitch } from 'serious-component-library'
import { BadgeCelebration } from '../components/badge-celebration/BadgeCelebration'
import { BingoSquare } from '../components/bingo/BingoSquare'
import { SettingsButton } from '../components/SettingsButton'
import { CATEGORIES, CATEGORY_THEME_COLOR, detectCategory } from '../data/categories'
import { deriveSquares } from '../lib/deriveSquares'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getOrCreateCard, setHasFreeSpace, toggleSquareCompleted, updateSquare } from '../lib/bingoCardRepository'
import { getSharedCard, getSharedWithMe } from '../lib/shareRepository'
import { FREE_POSITION, emptySquares } from '../types/bingoCard'
import type { BingoCard } from '../types/bingoCard'
import type { Badge } from '../types/badge'
import type { CardShare } from '../types/cardShare'
import type { CategoryKey } from '../types/goal'
import styles from './GoalBingo.module.css'

const CATEGORY_KEYS = Object.keys(CATEGORIES) as CategoryKey[]

const LETTERS = [
  { char: 'B', color: 'rgb(176,95,158)' },
  { char: 'I', color: 'rgb(158,68,138)' },
  { char: 'N', color: 'rgb(140,48,118)' },
  { char: 'G', color: 'rgb(118,33,98)' },
  { char: 'O', color: 'rgb(92,20,78)' },
]

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong'
}

function localOnlyCard(): BingoCard {
  return { id: 'local', hasFreeSpace: true, squares: emptySquares(), createdAt: new Date().toISOString() }
}

export function GoalBingo() {
  useDocumentTitle(
    'Goal Bingo • SMART Goal Crafter',
    'Track your SMART goals on a Goal Bingo card. Complete lines, earn badges, and compare progress with friends.',
    '/bingo',
  )

  const auth = useAuth()
  const [card, setCard] = useState<BingoCard | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null)
  const [isEditingLabel, setIsEditingLabel] = useState(false)
  const [draft, setDraft] = useState('')
  const [categoryDraft, setCategoryDraft] = useState<CategoryKey>('uncategorized')
  // Once the user picks a category themselves, typing stops auto-detecting it.
  const [isCategoryOverridden, setIsCategoryOverridden] = useState(false)
  const [celebratingBadges, setCelebratingBadges] = useState<Badge[]>([])

  const [isComparing, setIsComparing] = useState(false)
  const [sharedWithMe, setSharedWithMe] = useState<CardShare[]>([])
  const [selectedOwnerId, setSelectedOwnerId] = useState<string | null>(null)
  const [comparedCard, setComparedCard] = useState<BingoCard | null>(null)
  const [compareError, setCompareError] = useState<string | null>(null)

  useEffect(() => {
    if (auth.isLoading || !auth.isAuthenticated) return
    const token = auth.user?.access_token
    if (!token) return
    let cancelled = false
    getSharedWithMe(token).then((shares) => { if (!cancelled) setSharedWithMe(shares) }).catch(() => {})
    return () => {
      cancelled = true
    }
  }, [auth.isLoading, auth.isAuthenticated, auth.user])

  useEffect(() => {
    if (auth.isLoading) return

    if (!auth.isAuthenticated) {
      setCard(localOnlyCard())
      setLoadError(null)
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
    getOrCreateCard(token)
      .then((loaded) => {
        if (!cancelled) setCard(loaded)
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

  if (isLoading) {
    return (
      <>
        <SettingsButton />
        <main className={styles.page}>
          <div className={styles.inner}>
            <p className={styles.statusText}>Loading your card…</p>
          </div>
        </main>
      </>
    )
  }

  if (loadError || !card) {
    return (
      <>
        <SettingsButton />
        <main className={styles.page}>
          <div className={styles.inner}>
            <p className={styles.statusText}>
              {loadError ?? 'Something went wrong loading your card.'} Please refresh the page to try again.
            </p>
          </div>
        </main>
      </>
    )
  }

  const squares = deriveSquares(card)
  const comparedSquares = comparedCard ? deriveSquares(comparedCard) : null
  const selectedShare = sharedWithMe.find((s) => s.ownerSub === selectedOwnerId) ?? null
  const completedCount = squares.filter((sq) => sq.completed).length
  const emptyCount = squares.filter((sq) => !sq.isFree && !sq.label).length
  const selectedSquare = selectedPosition !== null ? squares.find((sq) => sq.position === selectedPosition) ?? null : null
  const labelDirty = isEditingLabel && selectedSquare !== null && draft.trim() !== selectedSquare.label
  const categoryDirty = selectedSquare !== null && categoryDraft !== (selectedSquare.category ?? 'uncategorized')
  const isDirty = labelDirty || categoryDirty

  async function commitChanges(): Promise<boolean> {
    if (!card || selectedPosition === null) return true
    if (!auth.isAuthenticated) {
      auth.signinPopup()
      return false
    }
    const token = auth.user?.access_token
    if (!token) return false
    try {
      const { card: updated, newBadges } = await updateSquare(token, card, selectedPosition, {
        label: draft.trim(),
        categoryOverride: categoryDraft,
      })
      setCard(updated)
      setSaveError(null)
      if (newBadges.length) setCelebratingBadges(newBadges)
      return true
    } catch (err) {
      setSaveError(errorMessage(err))
      return false
    }
  }

  async function selectPosition(position: number | null) {
    if (isDirty) {
      const shouldSave = window.confirm('Save your changes to this square?')
      if (shouldSave && !(await commitChanges())) return
    }
    setSelectedPosition(position)
    const sq = position !== null ? squares.find((s) => s.position === position) : null
    setDraft(sq ? sq.label : '')
    setCategoryDraft(sq ? sq.category ?? 'uncategorized' : 'uncategorized')
    setIsCategoryOverridden(sq ? sq.categoryOverride != null : false)
    setIsEditingLabel(sq ? sq.label === '' : false)
  }

  async function handleSave() {
    if (await commitChanges()) setIsEditingLabel(false)
  }

  // Discards the draft, no confirmation needed. Clicking Cancel is itself the 
  // explicit "I don't want this" signal. A square that never had a saved label 
  // (a brand-new empty square) has nothing to revert to, so this closes it entirely 
  // instead of leaving it open on a blank read-only view.
  function handleCancelEdit() {
    if (!selectedSquare) return
    if (!selectedSquare.label) {
      setSelectedPosition(null)
      setDraft('')
      setCategoryDraft('uncategorized')
      setIsCategoryOverridden(false)
      setIsEditingLabel(false)
      return
    }
    setDraft(selectedSquare.label)
    setCategoryDraft(selectedSquare.category ?? 'uncategorized')
    setIsCategoryOverridden(selectedSquare.categoryOverride != null)
    setIsEditingLabel(false)
  }

  async function handleMarkFinished() {
    if (!card || selectedPosition === null) return
    if (!auth.isAuthenticated) {
      auth.signinPopup()
      return
    }
    const token = auth.user?.access_token
    if (!token) return
    try {
      const { card: updated, newBadges } = await toggleSquareCompleted(token, card, selectedPosition)
      setCard(updated)
      setSaveError(null)
      if (newBadges.length) setCelebratingBadges(newBadges)
    } catch (err) {
      setSaveError(errorMessage(err))
    }
  }

  function selectCategory(value: string) {
    setCategoryDraft(value as CategoryKey)
    setIsCategoryOverridden(true)
  }

  // Entering edit on an existing goal clears any previous manual category pick, so auto-detect
  // resumes the moment they start typing — rewriting the text into a different goal entirely
  // shouldn't leave it stuck on a category chosen for the old wording.
  function handleEditClick() {
    setIsCategoryOverridden(false)
    setIsEditingLabel(true)
  }

  function handleDraftChange(value: string) {
    setDraft(value)
    if (!isCategoryOverridden) {
      setCategoryDraft(value.trim() ? detectCategory(value) : 'uncategorized')
    }
  }

  async function handleFreeSpaceChange(checked: boolean) {
    if (!card) return
    if (!auth.isAuthenticated) {
      auth.signinPopup()
      return
    }
    const token = auth.user?.access_token
    if (!token) return
    try {
      const { card: updated, newBadges } = await setHasFreeSpace(token, card, checked)
      setCard(updated)
      setSaveError(null)
      if (newBadges.length) setCelebratingBadges(newBadges)
    } catch (err) {
      setSaveError(errorMessage(err))
    }
    if (selectedPosition === FREE_POSITION) await selectPosition(null)
  }

  async function selectCompareOwner(ownerId: string) {
    const token = auth.user?.access_token
    if (!token) return
    setSelectedOwnerId(ownerId)
    setCompareError(null)
    try {
      setComparedCard(await getSharedCard(token, ownerId))
    } catch (err) {
      setCompareError(errorMessage(err))
      setComparedCard(null)
      setSelectedOwnerId(null)
    }
  }

  function toggleCompare() {
    const next = !isComparing
    setIsComparing(next)
    if (next && !selectedOwnerId && sharedWithMe.length > 0) {
      void selectCompareOwner(sharedWithMe[0].ownerSub)
    }
  }

  return (
    <>
      <SettingsButton />
      {celebratingBadges.length > 0 && (
        <BadgeCelebration badges={celebratingBadges} onClose={() => setCelebratingBadges([])} />
      )}
      <main className={styles.page} style={selectedSquare ? { paddingBottom: 180 } : undefined}>
      <div className={styles.inner}>
        <p className={styles.kicker}>A different way to see your progress,</p>
        <h1 className={styles.heading}>Goal Bingo</h1>
        <p className={styles.subhead}>
          Every square is a goal. Fill one in, then mark it off the moment you finish it.
        </p>

        {saveError && <p className={styles.saveError}>{saveError}</p>}

        <div className={styles.controls}>
          <ToggleSwitch
            label="Include a free space"
            size="sm"
            showIcons={false}
            checked={card.hasFreeSpace}
            onChange={(event) => {
              void handleFreeSpaceChange(event.target.checked)
            }}
          />
          {auth.isAuthenticated && (
            <Button size="sm" variant={isComparing ? 'outline' : 'primary'} onClick={toggleCompare}>
              {isComparing ? '✕ Done comparing' : '↔ Compare with a friend'}
            </Button>
          )}
        </div>

        {isComparing ? (
          <div className={styles.compareLayout}>
            {sharedWithMe.length === 0 ? (
              <p className={styles.statusText}>Nobody has shared their card with you yet.</p>
            ) : (
              <>
                <div className={styles.playerList}>
                  {sharedWithMe.map((share) => (
                    <button
                      key={share.ownerSub}
                      className={[styles.playerRow, share.ownerSub === selectedOwnerId ? styles.playerRowSelected : ''].filter(Boolean).join(' ')}
                      onClick={() => void selectCompareOwner(share.ownerSub)}
                    >
                      {share.ownerHandle}
                    </button>
                  ))}
                </div>
                {compareError && (
                  <Alert variant="negative" onDismiss={() => setCompareError(null)}>
                    {compareError}
                  </Alert>
                )}
                <div className={styles.comparedColumns}>
                  <div className={styles.comparedGrid}>
                    <div className={styles.comparedGridLabel}>Your card</div>
                    <div className={styles.grid}>
                      {squares.map((sq) => (
                        <BingoSquare
                          key={sq.position}
                          isFree={sq.isFree}
                          label={sq.label}
                          completed={sq.completed}
                          isSelected={selectedPosition === sq.position}
                          category={sq.category}
                          onSelect={() => {
                            void selectPosition(selectedPosition === sq.position ? null : sq.position)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  {comparedSquares && (
                    <div className={styles.comparedGrid}>
                      <div className={styles.comparedGridLabel}>{selectedShare?.ownerHandle}&rsquo;s card</div>
                      <div className={styles.grid}>
                        {comparedSquares.map((sq) => (
                          <BingoSquare
                            key={sq.position}
                            isFree={sq.isFree}
                            label={sq.label}
                            completed={sq.completed}
                            isSelected={false}
                            category={sq.category}
                            onSelect={() => {}}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        ) : (
          <>
            <div className={styles.letters}>
              {LETTERS.map((l) => (
                <div key={l.char} className={styles.letter} style={{ color: l.color }}>
                  {l.char}
                </div>
              ))}
            </div>

            <div className={styles.grid}>
              {squares.map((sq) => (
                <BingoSquare
                  key={sq.position}
                  isFree={sq.isFree}
                  label={sq.label}
                  completed={sq.completed}
                  isSelected={selectedPosition === sq.position}
                  category={sq.category}
                  onSelect={() => {
                    void selectPosition(selectedPosition === sq.position ? null : sq.position)
                  }}
                />
              ))}
            </div>
          </>
        )}

        <div className={styles.footer}>
          <p className={styles.footerText}>
            {completedCount} of 25 completed · {emptyCount} empty squares left
          </p>
        </div>
      </div>

      {selectedSquare && (
        <div className={styles.actionBarWrap}>
          <div className={styles.actionBar}>
            {isEditingLabel ? (
              <textarea
                className={styles.actionBarInput}
                value={draft}
                maxLength={500}
                placeholder="Type a goal…"
                autoFocus
                onChange={(event) => handleDraftChange(event.target.value)}
              />
            ) : (
              <p className={styles.actionBarLabelText}>{selectedSquare.label}</p>
            )}

            {!selectedSquare.isFree &&
              (isEditingLabel ? (
                <div className={styles.categoryChips}>
                  {CATEGORY_KEYS.map((key) => (
                    <Chip
                      key={key}
                      selected={categoryDraft === key}
                      color={CATEGORY_THEME_COLOR[key]}
                      disabled={selectedSquare.completed}
                      onClick={() => selectCategory(key)}
                    >
                      {CATEGORIES[key].label}
                    </Chip>
                  ))}
                </div>
              ) : (
                <span
                  className={styles.categoryBadge}
                  style={{ backgroundColor: CATEGORIES[categoryDraft].colorVar, borderColor: CATEGORIES[categoryDraft].colorVar }}
                >
                  {CATEGORIES[categoryDraft].label}
                </span>
              ))}

            <div className={styles.actionBarFooter}>
              {isEditingLabel ? (
                <Button size="sm" variant="ghost" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    void selectPosition(null)
                  }}
                >
                  Close
                </Button>
              )}
              <div className={styles.actionBarFooterRight}>
                {selectedSquare.label && (
                  <Button size="sm" variant="outline" onClick={() => void handleMarkFinished()}>
                    {selectedSquare.completed ? 'Mark as not finished' : 'Mark as finished'}
                  </Button>
                )}
                {!auth.isAuthenticated ? (
                  <Button size="sm" onClick={() => auth.signinPopup()}>
                    Sign in to save
                  </Button>
                ) : isEditingLabel ? (
                  <Button size="sm" onClick={() => void handleSave()} disabled={!isDirty}>
                    Save
                  </Button>
                ) : (
                  <Button size="sm" variant="ghost" disabled={selectedSquare.completed} onClick={handleEditClick}>
                    Edit
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      </main>
    </>
  )
}