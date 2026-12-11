import { Button, Chip, Input, Slider, TextArea } from 'serious-component-library'
import { useState } from 'react'
import { CATEGORIES, CATEGORY_THEME_COLOR, detectCategory } from '../../data/categories'
import type { CategoryKey, GoalDraft } from '../../types/goal'
import { achievabilitySuggestion, confidenceLabel } from '../../utils/confidence'
import { daysFromToday, todayIso } from '../../utils/date'
import styles from './GoalForm.module.css'

const CATEGORY_KEYS = Object.keys(CATEGORIES) as CategoryKey[]

export interface GoalFormProps {
  draft: GoalDraft
  onChange: (updater: (d: GoalDraft) => GoalDraft) => void
}

/**
 * The reusable set of questions behind a SMART goal. Used by both
 * CreateGoal (the full page) and GoalBingo's "Help me create a goal" drawer.
 */
export function GoalForm({ draft, onChange }: GoalFormProps) {
  // Once the user picks a category themselves, typing stops auto-detecting the category.
  // Mirrors the same pattern already used in GoalBingo.tsx's action bar.
  const [isCategoryOverridden, setIsCategoryOverridden] = useState(draft.category !== 'uncategorized')
  const category = CATEGORIES[draft.category]
  const days = daysFromToday(draft.dueDate)

  function handleWhatChange(value: string) {
    onChange((d) => ({
      ...d,
      specific: value,
      category: isCategoryOverridden ? d.category : value.trim() ? detectCategory(value) : 'uncategorized',
    }))
  }

  function selectCategory(key: CategoryKey) {
    setIsCategoryOverridden(true)
    onChange((d) => ({ ...d, category: key }))
  }

  return (
    <div className={styles.form}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Generally, what would you like to accomplish?</h3>
        <TextArea
          aria-label="Generally, what would you like to accomplish?"
          placeholder={`e.g. ${category.example.specific}`}
          value={draft.specific}
          onChange={(event) => handleWhatChange(event.target.value)}
          maxLength={280}
          fullWidth
        />
        <div className={styles.whatFooter}>
          <Button variant="ghost" size="sm" onClick={() => handleWhatChange(category.example.specific)}>
            Use an example
          </Button>
          <div className={styles.categoryChips}>
            {CATEGORY_KEYS.map((key) => (
              <Chip
                key={key}
                selected={draft.category === key}
                color={CATEGORY_THEME_COLOR[key]}
                onClick={() => selectCategory(key)}
              >
                {CATEGORIES[key].label}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>When would you like to complete this?</h3>
        <div className={styles.dateRow}>
          <Input
            aria-label="Target date"
            type="date"
            min={todayIso()}
            value={draft.dueDate}
            onChange={(event) => onChange((d) => ({ ...d, dueDate: event.target.value }))}
            style={{ maxWidth: 200 }}
          />
          {days !== null && <span className={styles.daysLeft}>{days >= 0 ? `${days} days from today` : 'in the past'}</span>}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>How do you plan to measure it?</h3>
        <Input
          aria-label="How do you plan to measure it?"
          fullWidth
          maxLength={200}
          placeholder="e.g. Certification exam passed"
          value={draft.metric.criterion}
          onChange={(event) => onChange((d) => ({ ...d, metric: { mode: 'milestone', criterion: event.target.value } }))}
        />
      </div>

      <div className={styles.confidenceSection}>
        <h4 className={styles.confidenceTitle}>Confidence check</h4>
        <h3 className={styles.sectionTitle}>
          On a scale of 1–10, how confident are you, given your time and resources? 1 is impossible, 10 is easy peasy.
        </h3>
        <Slider
          min={1}
          max={10}
          step={1}
          value={draft.confidence}
          onChange={(confidence) => onChange((d) => ({ ...d, confidence }))}
          formatValue={(v) => `${v}/10 · ${confidenceLabel(v)}`}
          fullWidth
        />
        {achievabilitySuggestion(draft.confidence) && (
          <div className={styles.confidenceSuggestion}>{achievabilitySuggestion(draft.confidence)}</div>
        )}
        <div className={styles.noteField}>
          <TextArea
            label="Is there anything else you need to achieve this goal?"
            placeholder="e.g. time, support, resources, someone else's help?"
            value={draft.achievableNote}
            onChange={(event) => onChange((d) => ({ ...d, achievableNote: event.target.value }))}
            maxLength={280}
            fullWidth
          />
        </div>
      </div>
    </div>
  )
}
