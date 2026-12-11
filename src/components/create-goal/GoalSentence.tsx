import type { GoalDraft, StepCompletion } from '../../types/goal'
import { formatDate } from '../../utils/date'
import styles from './GoalSentence.module.css'

export interface GoalSentenceProps {
  draft: GoalDraft
  completion: StepCompletion
}

/** The live "In order to..., I will..., by..." sentence, shared between the sticky top bar
 * (GoalSentenceBar) and the save panel's own goal-so-far summary.*/
export function GoalSentence({ draft, completion }: GoalSentenceProps) {
  const dueDateLabel = formatDate(draft.dueDate)

  return (
    <span className={styles.sentence}>
      In order to{' '}
      {completion.s ? (
        <span className={styles.partS}>{draft.specific}</span>
      ) : (
        <span className={styles.blank}>something specific</span>
      )}
      , I will{' '}
      {completion.m ? (
        <span className={styles.partM}>{draft.metric.criterion}</span>
      ) : (
        <span className={styles.blank}>something measurable</span>
      )}
      , by{' '}
      {completion.t ? <span className={styles.partT}>{dueDateLabel}</span> : <span className={styles.blank}>a target date</span>}.
    </span>
  )
}
