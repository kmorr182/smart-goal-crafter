import type { Badge } from '../types/badge'
import { fetchBadges } from './badgeApi'

/** Kept as its own domain function (rather than calling fetchBadges directly from pages),
 * matching bingoCardRepository.ts's split — a 1:1 passthrough today, but gives future logic
 * (e.g. client-side sorting/grouping) an obvious home. */
export async function getAllBadges(accessToken: string): Promise<Badge[]> {
  return fetchBadges(accessToken)
}
