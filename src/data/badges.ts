import type { IconName, ThemeColor } from 'serious-component-library'
import type { BadgeType } from '../types/badge'
import { CATEGORY_THEME_COLOR } from './categories'

export interface BadgeInfo {
  label: string
  description: string
  icon: IconName
  themeColor: ThemeColor
}

// TODO: Create fun and unique badges for each achievement.
// Every badge uses the same placeholder glyph for now. Real per-badge art comes later. Centralizing
// icon/color here means swapping it in later is a one-line edit per badge, not a rewrite.
const PLACEHOLDER_ICON: IconName = 'star'

export const BADGES: Record<BadgeType, BadgeInfo> = {
  'first-goal-bingo': {
    label: 'First Goal Bingo',
    description: 'Complete your very first line on a Goal Bingo card.',
    icon: PLACEHOLDER_ICON,
    themeColor: 'amber',
  },
  'four-corners': {
    label: 'Four Corners',
    description: 'Complete all four corner squares on one card.',
    icon: PLACEHOLDER_ICON,
    themeColor: 'cobalt',
  },
  'full-card-blackout': {
    label: 'Full Card Blackout',
    description: 'Complete every square on one card.',
    icon: PLACEHOLDER_ICON,
    themeColor: 'slate',
  },
  'vertical-bingo': {
    label: 'Vertical Bingo',
    description: 'Complete a full column on one card.',
    icon: PLACEHOLDER_ICON,
    themeColor: 'violet',
  },
  'horizontal-bingo': {
    label: 'Horizontal Bingo',
    description: 'Complete a full row on one card.',
    icon: PLACEHOLDER_ICON,
    themeColor: 'forest',
  },
  'diagonal-bingo': {
    label: 'Diagonal Bingo',
    description: 'Complete a full diagonal on one card.',
    icon: PLACEHOLDER_ICON,
    themeColor: 'ruby',
  },
  'health-hero': {
    label: 'Health Hero',
    description: 'Complete a full line of Health & Fitness goals.',
    icon: PLACEHOLDER_ICON,
    themeColor: CATEGORY_THEME_COLOR.health,
  },
  'career-crusher': {
    label: 'Career Crusher',
    description: 'Complete a full line of Career goals.',
    icon: PLACEHOLDER_ICON,
    themeColor: CATEGORY_THEME_COLOR.career,
  },
  'finance-phenom': {
    label: 'Finance Phenom',
    description: 'Complete a full line of Finance goals.',
    icon: PLACEHOLDER_ICON,
    themeColor: CATEGORY_THEME_COLOR.finance,
  },
  'learning-legend': {
    label: 'Learning Legend',
    description: 'Complete a full line of Learning goals.',
    icon: PLACEHOLDER_ICON,
    themeColor: CATEGORY_THEME_COLOR.learning,
  },
  'relationship-rockstar': {
    label: 'Relationship Rockstar',
    description: 'Complete a full line of Relationships goals.',
    icon: PLACEHOLDER_ICON,
    themeColor: CATEGORY_THEME_COLOR.relationships,
  },
  'personal-pioneer': {
    label: 'Personal Pioneer',
    description: 'Complete a full line of Personal goals.',
    icon: PLACEHOLDER_ICON,
    themeColor: CATEGORY_THEME_COLOR.personal,
  },
  'spiritual-sage': {
    label: 'Spiritual Sage',
    description: 'Complete a full line of Spiritual goals.',
    icon: PLACEHOLDER_ICON,
    themeColor: CATEGORY_THEME_COLOR.spiritual,
  },
  'philanthropy-pillar': {
    label: 'Pillar of Philanthropy',
    description: 'Complete a full line of Philanthropy goals.',
    icon: PLACEHOLDER_ICON,
    themeColor: CATEGORY_THEME_COLOR.philanthropy,
  },
}
