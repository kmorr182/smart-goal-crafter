import type { CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Button } from 'serious-component-library'
import type { AddedGoal, CategoryKey, GoalDraft, StepCompletion } from '../../types/goal'
import { CATEGORIES } from '../../data/categories'
import { confidenceLabel } from '../../utils/confidence'
import { GoalSentence } from './GoalSentence'
import { RecommendationPanel } from './RecommendationPanel'
import { ReplaceSquarePicker } from './ReplaceSquarePicker'
import { ShareGoal } from './ShareGoal'
import type { DerivedSquare } from '../../lib/deriveSquares'
import styles from './GoalPreviewPanel.module.css'

const CONFIDENCE_RGB = 'var(--step-a-rgb)'

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export interface GoalPreviewPanelProps {
  draft: GoalDraft
  completion: StepCompletion
  /** Every goal committed to a square during the current session.
   * The panel stays open after each add so more goals can be added from the same recommendation. */
  addedGoals: AddedGoal[]
  onAddToBingo: (goalText: string, category: CategoryKey, isPrimary: boolean) => void
  isAuthenticated: boolean
  /** Only set while a "no empty square" pick is pending. */
  pickerSquares: DerivedSquare[] | null
  onPickSquare: (position: number) => void
  onCancelPicker: () => void
}

export function GoalPreviewPanel({
  draft,
  completion,
  addedGoals,
  onAddToBingo,
  isAuthenticated,
  pickerSquares,
  onPickSquare,
  onCancelPicker,
}: GoalPreviewPanelProps) {
  const category = CATEGORIES[draft.category]
  const canSave = completion.s && completion.m && completion.t
  const [polishedSentence, setPolishedSentence] = useState<string | null>(null)
  const navigate = useNavigate()

  return (
    <div className={styles.panel}>
      <div className={styles.panelLabel}>Progress &amp; recommendations</div>
      {draft.specific && (
        <span className={styles.categoryBadge} style={{ background: category.colorVar }}>
          {category.label}
        </span>
      )}
      <div className={styles.sentenceBlock}>
        <GoalSentence draft={draft} completion={completion} />
      </div>

      <RecommendationPanel
        draft={draft}
        disabled={!canSave}
        onRecommendation={(result) => setPolishedSentence(result.polishedSentence)}
        onAddToBingo={onAddToBingo}
        isAuthenticated={isAuthenticated}
        addedGoals={addedGoals}
      />

      {pickerSquares && <ReplaceSquarePicker squares={pickerSquares} onPick={onPickSquare} onCancel={onCancelPicker} />}

      {addedGoals.length > 0 && (
        <div className={styles.addedSummary}>
          <div className={styles.addedSummaryHead}>
            <CheckIcon />
            <span>
              {addedGoals.length} goal{addedGoals.length === 1 ? '' : 's'} added to your card
            </span>
          </div>
          <ul className={styles.addedList}>
            {addedGoals.map((g, i) => (
              <li key={i}>{g.goalText}</li>
            ))}
          </ul>
          <Button size="sm" variant="outline" onClick={() => navigate('/bingo')}>
            View your card
          </Button>
        </div>
      )}

      <div className={styles.rationale}>
        {completion.a && (
          <div className={styles.rationaleItem} style={{ '--step-rgb': CONFIDENCE_RGB } as CSSProperties}>
            <CheckIcon />
            <span>
              <strong>Confidence:</strong> {draft.confidence}/10 - {confidenceLabel(draft.confidence)}
              {draft.achievableNote && ` - ${draft.achievableNote}`}
            </span>
          </div>
        )}
      </div>

      <ShareGoal draft={draft} disabled={!canSave} polishedSentence={polishedSentence} />
    </div>
  )
}
