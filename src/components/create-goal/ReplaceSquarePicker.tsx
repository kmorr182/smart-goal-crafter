import { Button } from 'serious-component-library'
import { BingoSquare } from '../bingo/BingoSquare'
import type { DerivedSquare } from '../../lib/deriveSquares'
import styles from './ReplaceSquarePicker.module.css'

export interface ReplaceSquarePickerProps {
  squares: DerivedSquare[]
  onPick: (position: number) => void
  onCancel: () => void
}

/** Shown when every square is already filled and a new goal still needs a home. 
 * Pick one to overwrite (same as editing any square manually) or back out entirely. */
export function ReplaceSquarePicker({ squares, onPick, onCancel }: ReplaceSquarePickerProps) {
  return (
    <div className={styles.wrap}>
      <p className={styles.message}>Your board is full. Choose a square to replace, or cancel.</p>
      <div className={styles.grid}>
        {squares
          .filter((sq) => !sq.isFree)
          .map((sq) => (
            <BingoSquare
              key={sq.position}
              isFree={false}
              label={sq.label}
              completed={sq.completed}
              isSelected={false}
              category={sq.category}
              onSelect={() => onPick(sq.position)}
            />
          ))}
      </div>
      <Button variant="ghost" size="sm" onClick={onCancel}>
        Cancel
      </Button>
    </div>
  )
}
