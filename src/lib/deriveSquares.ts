import { FREE_POSITION } from '../types/bingoCard'
import type { BingoCard, BingoSquare } from '../types/bingoCard'
import type { CategoryKey } from '../types/goal'
import { detectCategory } from '../data/categories'

export interface DerivedSquare extends BingoSquare {
  isFree: boolean
  category: CategoryKey | null
}

/** Resolves each square's on-screen isFree/label/completed/category. Shared by the main grid and
 * the read-only comparison grid on GoalBingo.tsx so both use identical derivation. */
export function deriveSquares(card: BingoCard): DerivedSquare[] {
  return card.squares.map((sq) => {
    const isFree = card.hasFreeSpace && sq.position === FREE_POSITION
    const label = isFree ? '' : sq.label
    const category = sq.categoryOverride ?? (label ? detectCategory(label) : null)
    return { ...sq, isFree, completed: isFree ? true : sq.completed, label, category }
  })
}

/** Resolves where an "Add to BINGO" write should land: an explicit target square (e.g. the one
 * already selected in GoalBingo's drawer) if given, else the first empty, non-free square,
 * or 'no-empty-square', when the board is full and the caller should offer to replace one. */
export function findTargetPosition(card: BingoCard, explicitPosition?: number): number | 'no-empty-square' {
  if (explicitPosition != null) return explicitPosition
  const empty = deriveSquares(card).find((sq) => !sq.isFree && !sq.label)
  return empty ? empty.position : 'no-empty-square'
}
