import type { CategoryKey } from './goal'

export interface BingoSquare {
  position: number
  label: string
  completed: boolean
  /** Manual pick that wins over the label-based auto-detected category. Null/undefined means "auto". */
  categoryOverride?: CategoryKey | null
  /** The category this square actually shows on screen (categoryOverride, else auto-detected
   * from the label, else null), sent on every save so the backend can evaluate category
   * badges against it, since the backend has no keyword-detection logic of its own. Computed
   * in bingoCardRepository.ts, not here. */
  effectiveCategory?: CategoryKey | null
}

export const FREE_POSITION = 12
export const BOARD_SIZE = 25

export interface BingoCard {
  id: string
  /** Whether position 12 renders as the fixed, always-completed FREE square or a normal one.
   * Toggling this never clears that square's own label/completed.
   * Toggling on/off flips it back and whatever was there returns. */
  hasFreeSpace: boolean
  squares: BingoSquare[]
  createdAt: string
}

export function emptySquares(): BingoSquare[] {
  return Array.from({ length: BOARD_SIZE }, (_, position) => ({
    position,
    label: '',
    completed: false,
    categoryOverride: null,
  }))
}
