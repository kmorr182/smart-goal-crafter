import type { BingoCard, BingoSquare } from '../types/bingoCard'
import { FREE_POSITION, emptySquares } from '../types/bingoCard'
import type { CategoryKey } from '../types/goal'
import type { Badge } from '../types/badge'
import { detectCategory } from '../data/categories'
import { fetchBingoCard, saveBingoCard } from './bingoCardApi'

function emptyCard(): BingoCard {
  return {
    id: crypto.randomUUID(),
    hasFreeSpace: true,
    squares: emptySquares(),
    createdAt: new Date().toISOString(),
  }
}

/** Attaches each square's resolved on-screen category (override, else auto-detected from the
 * label, else null) as `effectiveCategory`, sent to the backend on every save — it has no
 * keyword-detection logic of its own, so this is the one place that needs to compute it. */
function withEffectiveCategories(squares: BingoSquare[]): BingoSquare[] {
  return squares.map((sq) => ({
    ...sq,
    effectiveCategory: sq.categoryOverride ?? (sq.label ? detectCategory(sq.label) : null),
  }))
}

/**
 * Fetches the signed-in user's bingo card from the API, creating (and persisting) a fresh blank one
 * if none exists yet. Every mutation below takes the current card as a parameter rather than
 * re-fetching it itself.
 */
export async function getOrCreateCard(accessToken: string): Promise<BingoCard> {
  const existing = await fetchBingoCard(accessToken)
  if (existing) return existing
  const { card } = await saveBingoCard(accessToken, emptyCard())
  return card
}

export async function updateSquare(
  accessToken: string,
  card: BingoCard,
  position: number,
  patch: { label?: string; categoryOverride?: CategoryKey | null },
): Promise<{ card: BingoCard; newBadges: Badge[] }> {
  if (card.hasFreeSpace && position === FREE_POSITION) return { card, newBadges: [] }
  return saveBingoCard(accessToken, {
    ...card,
    squares: withEffectiveCategories(card.squares.map((sq) => (sq.position === position ? { ...sq, ...patch } : sq))),
  })
}
/** No-ops on the FREE square while it's active. It's always completed, not toggleable. */
export async function toggleSquareCompleted(
  accessToken: string,
  card: BingoCard,
  position: number,
): Promise<{ card: BingoCard; newBadges: Badge[] }> {
  if (card.hasFreeSpace && position === FREE_POSITION) return { card, newBadges: [] }
  return saveBingoCard(accessToken, {
    ...card,
    squares: withEffectiveCategories(card.squares.map((sq) => (sq.position === position ? { ...sq, completed: !sq.completed } : sq))),
  })
}

export async function setHasFreeSpace(
  accessToken: string,
  card: BingoCard,
  hasFreeSpace: boolean,
): Promise<{ card: BingoCard; newBadges: Badge[] }> {
  return saveBingoCard(accessToken, { ...card, hasFreeSpace, squares: withEffectiveCategories(card.squares) })
}
