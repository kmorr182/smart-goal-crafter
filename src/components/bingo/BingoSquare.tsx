import { Tile } from 'serious-component-library'
import { CATEGORY_THEME_COLOR } from '../../data/categories'
import type { CategoryKey } from '../../types/goal'
import styles from './BingoSquare.module.css'

export interface BingoSquareProps {
  isFree: boolean
  label: string
  completed: boolean
  isSelected: boolean
  category?: CategoryKey | null
  onSelect: () => void
}

/** One square: the fixed FREE tile, an empty "+ Add a goal" placeholder, or a filled tile.
 * Clicking either placeholder/filled tile just selects it.
 * Editing and marking finished happen from the shared action bar below.
 **/
export function BingoSquare({ isFree, label, completed, isSelected, category, onSelect }: BingoSquareProps) {
  if (isFree) {
    return (
      <div className={styles.free} aria-label="Free square">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#f4c550" aria-hidden="true">
          <path d="M12 2l2.9 6.6L22 9.6l-5 4.9 1.2 7-6.2-3.6-6.2 3.6 1.2-7-5-4.9 7.1-1z" />
        </svg>
        <span className={styles.freeLabel}>FREE</span>
      </div>
    )
  }

  if (!label) {
    return (
      <Tile empty selected={isSelected} aria-label="Empty square" onClick={onSelect} className={styles.tileShape}>
        <span className={styles.emptyContent}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Add a goal</span>
        </span>
      </Tile>
    )
  }

  return (
    <Tile
      color={category ? CATEGORY_THEME_COLOR[category] : undefined}
      completed={completed}
      selected={isSelected}
      aria-label={`${label}, ${completed ? 'completed' : 'not completed yet'}`}
      onClick={onSelect}
      className={styles.tileShape}
    >
      {label}
    </Tile>
  )
}
