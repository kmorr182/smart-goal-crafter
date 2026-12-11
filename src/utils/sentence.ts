import type { GoalDraft } from '../types/goal'
import { formatDate } from './date'

/**
 * Plain-text assembly of the "In order to ___, I will ___, by ___" sentence the live preview
 * renders. This is used anywhere the goal needs to leave the app as a single string (the
 * recommendation mock, sharing) rather than the colored-span JSX version in GoalSentence.
 */
export function buildGoalSentence(draft: GoalDraft): string {
  const dueDateLabel = formatDate(draft.dueDate) ?? 'a target date'
  const raw = `In order to ${draft.specific}, I will ${draft.metric.criterion}, by ${dueDateLabel}.`
  const collapsed = raw.replace(/\s+/g, ' ').trim()
  return collapsed.charAt(0).toUpperCase() + collapsed.slice(1)
}
