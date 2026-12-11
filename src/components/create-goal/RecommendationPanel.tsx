import { useState } from 'react'
import { Button } from 'serious-component-library'
import type { AddedGoal, CategoryKey, GoalDraft } from '../../types/goal'
import type { GoalRecommendation } from '../../types/recommendation'
import { requestGoalRecommendation } from '../../utils/recommendation'
import styles from './RecommendationPanel.module.css'

export interface RecommendationPanelProps {
  draft: GoalDraft
  /** Disabled until the goal has enough content for the API's validation to accept it. */
  disabled: boolean
  /** Fired with the polished sentence whenever a new recommendation comes back, so Share can
   * offer it instead of the plain assembled sentence. */
  onRecommendation?: (result: GoalRecommendation) => void
  /** Fired with the chosen text (the polished sentence, or one supporting idea's title), the
   * goal's category, and whether this was the main polished-sentence button (true) or one of
   * the supporting ideas (false). Callers that have an explicit target square (e.g. the one
   * already selected in GoalBingo's drawer) use that distinction to decide where it lands.
   * Omit to hide the "Add to BINGO" buttons entirely. */
  onAddToBingo?: (goalText: string, category: CategoryKey, isPrimary: boolean) => void
  /** Purely a label/expectation-setting flag, not a gate. onAddToBingo still fires either
   * way, the caller decides what happens (e.g. a sign-in popup) when this is false. */
  isAuthenticated?: boolean
  /** Already committed to a square this session. Matching items show "Added" instead of the
   * button, so several recommendations can be added one after another without the panel
   * resetting or closing in between. */
  addedGoals?: AddedGoal[]
}

/**
 * "Create recommendation": sends the assembled goal to smart-goal-crafter-api and shows back a
 * polished sentence plus a couple of smaller supporting goals.
 */
export function RecommendationPanel({
  draft,
  disabled,
  onRecommendation,
  onAddToBingo,
  isAuthenticated = true,
  addedGoals = [],
}: RecommendationPanelProps) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<GoalRecommendation | null>(null)
  const [error, setError] = useState<string | null>(null)
  const addToBingoLabel = isAuthenticated ? 'Add to BINGO' : 'Sign in & add to BINGO card'
  const isAdded = (goalText: string) => addedGoals.some((g) => g.goalText === goalText)

  async function handleClick() {
    setLoading(true)
    setError(null)
    try {
      const recommendation = await requestGoalRecommendation(draft)
      setResult(recommendation)
      onRecommendation?.(recommendation)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not get a recommendation right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.actionsRow}>
        <Button loading={loading} disabled={disabled} onClick={handleClick}>
          {result ? 'Review again' : 'Create recommendation'}
        </Button>
      </div>
      {error && <p className={styles.error}>{error}</p>}

      {result && (
        <div className={styles.result}>
          <div className={styles.resultHead}>
            <span className={styles.resultLabel}>Recommendation</span>
            <span className={styles.previewBadge}>Preview</span>
          </div>
          <p className={styles.polished}>{result.polishedSentence}</p>
          {onAddToBingo &&
            (isAdded(result.polishedSentence) ? (
              <span className={styles.addedBadge}>✓ Added</span>
            ) : (
              <Button size="sm" variant="outline" onClick={() => onAddToBingo(result.polishedSentence, draft.category, true)}>
                {addToBingoLabel}
              </Button>
            ))}
          <div className={styles.supportingLabel}>Consider setting these alongside it:</div>
          <ul className={styles.supportingList}>
            {result.supportingGoals.map((idea) => (
              <li key={idea.title}>
                <div className={styles.supportingListHead}>
                  <strong>{idea.title}</strong>
                  {onAddToBingo &&
                    (isAdded(idea.title) ? (
                      <span className={styles.addedBadge}>✓ Added</span>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => onAddToBingo(idea.title, draft.category, false)}>
                        {addToBingoLabel}
                      </Button>
                    ))}
                </div>
                <span>{idea.reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
