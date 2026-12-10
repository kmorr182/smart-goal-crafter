import { useRef, useState } from 'react'
import { useAuth } from 'react-oidc-context'
import { BadgeCelebration } from '../components/badge-celebration/BadgeCelebration'
import { GoalForm } from '../components/create-goal/GoalForm'
import { IdeaPrompt } from '../components/create-goal/IdeaPrompt'
import { GoalSentenceBar } from '../components/create-goal/GoalSentenceBar'
import { GoalPreviewPanel } from '../components/create-goal/GoalPreviewPanel'
import { detectCategory } from '../data/categories'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getOrCreateCard, updateSquare } from '../lib/bingoCardRepository'
import { findTargetPosition, deriveSquares } from '../lib/deriveSquares'
import { EMPTY_GOAL_DRAFT, computeCompletion } from '../types/goal'
import type { AddedGoal, CategoryKey, GoalDraft } from '../types/goal'
import type { Badge } from '../types/badge'
import type { BingoCard } from '../types/bingoCard'
import styles from './CreateGoal.module.css'

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong'
}

export function CreateGoal() {
  useDocumentTitle(
    'SMART Goal Crafter',
    'Turn a rough idea into one well-formed SMART goal • specific, measurable, achievable, relevant, and time-bound.',
    '/',
  )

  const auth = useAuth()
  const [idea, setIdea] = useState('')
  const [started, setStarted] = useState(false)
  const [draft, setDraft] = useState<GoalDraft>(EMPTY_GOAL_DRAFT)
  const [card, setCard] = useState<BingoCard | null>(null)
  const [addedGoals, setAddedGoals] = useState<AddedGoal[]>([])
  const [pendingGoal, setPendingGoal] = useState<{ goalText: string; category: CategoryKey } | null>(null)
  const [addError, setAddError] = useState<string | null>(null)
  const [celebratingBadges, setCelebratingBadges] = useState<Badge[]>([])
  const builderRef = useRef<HTMLDivElement>(null)

  const completion = computeCompletion(draft)

  function handleContinue() {
    const detected = detectCategory(idea)
    setDraft((d) => ({ ...d, idea, specific: idea, category: detected }))
    setStarted(true)
    // Let the reveal animation start before scrolling, matching the prototype's feel.
    setTimeout(() => builderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
  }

  async function ensureCard(): Promise<BingoCard | null> {
    if (card) return card
    const token = auth.user?.access_token
    if (!token) return null
    const loaded = await getOrCreateCard(token)
    setCard(loaded)
    return loaded
  }

  async function handleAddToBingo(goalText: string, category: CategoryKey) {
    // CreateGoal always auto-fills the next empty square. There is no pre-selected square
    // here the way there is in GoalBingo's drawer.
    if (!auth.isAuthenticated) {
      auth.signinPopup()
      return
    }
    const token = auth.user?.access_token
    if (!token) return

    setAddError(null)
    try {
      const currentCard = await ensureCard()
      if (!currentCard) return

      const target = findTargetPosition(currentCard)
      if (target === 'no-empty-square') {
        setPendingGoal({ goalText, category })
        return
      }

      const { card: updated, newBadges } = await updateSquare(token, currentCard, target, {
        label: goalText,
        categoryOverride: category,
      })
      setCard(updated)
      setAddedGoals((prev) => [...prev, { goalText, category }])
      if (newBadges.length) setCelebratingBadges(newBadges)
    } catch (err) {
      setAddError(errorMessage(err))
    }
  }

  async function handlePickSquare(position: number) {
    const token = auth.user?.access_token
    if (!token || !card || !pendingGoal) return
    setAddError(null)
    try {
      const { card: updated, newBadges } = await updateSquare(token, card, position, {
        label: pendingGoal.goalText,
        categoryOverride: pendingGoal.category,
      })
      setCard(updated)
      setAddedGoals((prev) => [...prev, pendingGoal])
      setPendingGoal(null)
      if (newBadges.length) setCelebratingBadges(newBadges)
    } catch (err) {
      setAddError(errorMessage(err))
    }
  }

  return (
    <>
      {celebratingBadges.length > 0 && (
        <BadgeCelebration badges={celebratingBadges} onClose={() => setCelebratingBadges([])} />
      )}

      {started && <GoalSentenceBar draft={draft} completion={completion} />}

      <main className={styles.page}>
        <IdeaPrompt value={idea} onChange={setIdea} onContinue={handleContinue} />

        {started && (
          <div className={styles.builder} ref={builderRef}>
            {addError && <p className={styles.saveError}>{addError}</p>}
            <div className={styles.stepList}>
              <GoalForm draft={draft} onChange={setDraft} />
            </div>

            <GoalPreviewPanel
              draft={draft}
              completion={completion}
              addedGoals={addedGoals}
              onAddToBingo={handleAddToBingo}
              isAuthenticated={auth.isAuthenticated}
              pickerSquares={pendingGoal && card ? deriveSquares(card) : null}
              onPickSquare={(position) => void handlePickSquare(position)}
              onCancelPicker={() => setPendingGoal(null)}
            />
          </div>
        )}
      </main>
    </>
  )
}
