// Mirrors smart-goal-crafter-api's types.ts. Keep them in sync.
export type ShapeBadgeType =
  | 'first-goal-bingo'
  | 'four-corners'
  | 'full-card-blackout'
  | 'vertical-bingo'
  | 'horizontal-bingo'
  | 'diagonal-bingo'

export type CategoryBadgeType =
  | 'health-hero'
  | 'career-crusher'
  | 'finance-phenom'
  | 'learning-legend'
  | 'relationship-rockstar'
  | 'personal-pioneer'
  | 'spiritual-sage'
  | 'philanthropy-pillar'

export type BadgeType = ShapeBadgeType | CategoryBadgeType

export interface Badge {
  badgeId: string
  badgeType: BadgeType
  earnedAt: string
  earnedYear: number
  cardId: string
}
