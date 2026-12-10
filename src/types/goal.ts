export type CategoryKey =
  | 'health'
  | 'career'
  | 'finance'
  | 'learning'
  | 'relationships'
  | 'personal'
  | 'spiritual'
  | 'philanthropy'
  | 'uncategorized'

/**
 * The Measurable piece of a SMART goal — a single yes/no completion criterion. `mode` stays a
 * literal (rather than dropping it) because the backend's validateDraft still requires it.
 */
export type GoalMetric = { mode: 'milestone'; criterion: string }

export const EMPTY_MILESTONE_METRIC: GoalMetric = { mode: 'milestone', criterion: '' }

/**
 * A goal in progress, one field per SMART letter (plus the category it was detected under).
 * There's no separate Relevant question anymore — the "why" is just whatever was typed for
 * Specific, so the backend's still-required `relevant` field is filled in from `specific` at
 * the point a recommendation is requested (see utils/recommendation.ts), not asked here.
 */
export interface GoalDraft {
  /** The rough idea the user started from, before it became a SMART goal. */
  idea: string
  category: CategoryKey
  /** Specific */
  specific: string
  /** Measurable */
  metric: GoalMetric
  /** Achievable */
  confidence: number
  achievableNote: string
  /** Time-bound */
  dueDate: string
}

export const EMPTY_GOAL_DRAFT: GoalDraft = {
  idea: '',
  category: 'uncategorized',
  specific: '',
  metric: EMPTY_MILESTONE_METRIC,
  confidence: 5,
  achievableNote: '',
  dueDate: '',
}

/** Which SMART letters are meaningfully filled in, computed from a draft. */
export interface StepCompletion {
  s: boolean
  m: boolean
  a: boolean
  t: boolean
}

/** A single goal that's been committed to a Bingo square via "Add to BINGO" in the current
 * recommendation session — tracked as a list (not just the last one) so a recommendation
 * panel can mark several of its own items "added" at once without closing or resetting. */
export interface AddedGoal {
  goalText: string
  category: CategoryKey
}

export function computeCompletion(draft: GoalDraft): StepCompletion {
  return {
    s: draft.specific.trim().length > 4,
    m: draft.metric.criterion.trim().length > 4,
    // Confidence always has a value (defaults to 5), and the note is optional elaboration.
    // Achievable is never "incomplete" the way Specific/Measurable/Time-bound can be.
    a: true,
    t: Boolean(draft.dueDate),
  }
}
