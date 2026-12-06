import type { ThemeColor } from 'serious-component-library'
import type { CategoryKey } from '../types/goal'

export interface CategoryInfo {
  label: string
  /** CSS var, e.g. 'var(--cat-health)' — see src/styles/steps.css. */
  colorVar: string
  /** Keywords checked against the user's rough idea (case-insensitive substring match). */
  keywords: string[]
  /**
   * Example content used to seed the "Use an example" chips and placeholders. `relevant` is
   * phrased to complete "In order to ___" (see the live goal sentence), not as a standalone
   * sentence.
   */
  example: {
    specific: string
    target: number
    unit: string
    relevant: string
  }
  /** Smaller goals that tend to support this category's goals — used by the recommendation panel. */
  supportingGoalIdeas: { title: string; reason: string }[]
}

export const CATEGORIES: Record<CategoryKey, CategoryInfo> = {
  health: {
    label: 'Health & Fitness',
    colorVar: 'var(--cat-health)',
    keywords: ['health', 'fit', 'run', 'gym', 'weight', 'exercise', 'sleep', 'diet', 'workout', 'shape'],
    example: {
      specific: 'Run a 5K race without stopping',
      target: 5,
      unit: 'km',
      relevant: 'have more energy for the people I love',
    },
    supportingGoalIdeas: [
      { title: 'Track your sleep for one week', reason: 'Energy and consistency often start with rest — this shows your real baseline.' },
      { title: 'Find a workout partner or class', reason: 'Goals with built-in accountability are far more likely to stick.' },
    ],
  },
  career: {
    label: 'Career',
    colorVar: 'var(--cat-career)',
    keywords: ['job', 'career', 'promot', 'work', 'resume', 'interview', 'skill', 'certif'],
    example: {
      specific: 'Get promoted to senior designer',
      target: 1,
      unit: 'sessions',
      relevant: "reflect the work I've put in this year",
    },
    supportingGoalIdeas: [
      { title: 'Ask a mentor for quarterly feedback', reason: 'Regular outside perspective catches blind spots before a review does.' },
      { title: 'Document one win each week', reason: "Makes the case for you obvious when it's time to make it." },
    ],
  },
  finance: {
    label: 'Finance',
    colorVar: 'var(--cat-finance)',
    keywords: ['money', 'save', 'saving', 'debt', 'budget', 'invest', 'financ', 'pay off'],
    example: {
      specific: 'Save $5,000 toward a house down payment',
      target: 5000,
      unit: '$',
      relevant: 'have stability going into the next chapter',
    },
    supportingGoalIdeas: [
      { title: 'Automate a weekly transfer to savings', reason: 'Removes the willpower requirement — the goal happens by default.' },
      { title: 'Track spending for one month first', reason: 'Knowing where the money actually goes makes the target realistic.' },
    ],
  },
  learning: {
    label: 'Learning',
    colorVar: 'var(--cat-learning)',
    keywords: ['learn', 'study', 'course', 'language', 'spanish', 'read', 'book', 'degree'],
    example: {
      specific: 'Read 3 new books related to my goal',
      target: 3,
      unit: 'books',
      relevant: 'broaden my knowledge of the subject',
    },
    supportingGoalIdeas: [
      { title: 'Dedicate 30 minutes of study time per day', reason: 'Develop a habit of studying.' },
      { title: 'Join a club related to what you\'re studying', reason: 'Having support from like-minded friends can feed your motivation.' },
    ],
  },
  relationships: {
    label: 'Relationships',
    colorVar: 'var(--cat-relationships)',
    keywords: ['relationship', 'family', 'friend', 'partner', 'marriage', 'connect'],
    example: {
      specific: 'Have a weekly no-phones dinner with my partner',
      target: 12,
      unit: 'sessions',
      relevant: 'make more room for real conversation, without screens',
    },
    supportingGoalIdeas: [
      { title: 'Put a recurring reminder on the calendar', reason: "Good intentions fade; a standing plan doesn't." },
      { title: 'Ask what would make it feel special to them too', reason: "It's their time to enjoy as much as yours to keep." },
    ],
  },
  personal: {
    label: 'Personal',
    colorVar: 'var(--cat-personal)',
    keywords: ['myself', 'personal', 'hobby', 'journal', 'declutter', 'habit'],
    example: {
      specific: 'Read 12 books this year',
      target: 12,
      unit: 'books',
      relevant: 'spend more time on the things that matter to me',
    },
    supportingGoalIdeas: [
      { title: 'Keep the book (or activity) visible and ready', reason: 'Removing friction is often the real key to consistency.' },
      { title: 'Set a small weekly check-in with yourself', reason: 'A short regular reflection keeps the goal from quietly slipping.' },
    ],
  },
  spiritual: {
    label: 'Spiritual',
    colorVar: 'var(--cat-spiritual)',
    keywords: [
      'bible',
      'pray',
      'prayer',
      'meditate',
      'meditation',
      'faith',
      'church',
      'worship',
      'spiritual',
      'quran',
      'koran',
      'torah',
      'talmud',
      'bhagavad gita',
      'vedas',
      'upanishads',
      'sutra',
      'tripitaka',
      'guru granth sahib',
      'tao te ching',
      'book of mormon',
    ],
    example: {
      specific: 'Read through the Bible in a year',
      target: 365,
      unit: 'days',
      relevant: 'grow closer to my faith',
    },
    supportingGoalIdeas: [
      { title: 'Set a consistent time of day to practice', reason: 'Same time, same place makes it a habit instead of a hope.' },
      { title: 'Find a group or community doing the same thing', reason: 'Shared practice tends to outlast solo willpower.' },
    ],
  },
  philanthropy: {
    label: 'Philanthropy',
    colorVar: 'var(--cat-philanthropy)',
    keywords: ['volunteer', 'charity', 'donate', 'donat', 'philanthrop', 'nonprofit', 'non-profit', 'give back', 'community service'],
    example: {
      specific: 'Volunteer at the local food bank once a month',
      target: 12,
      unit: 'sessions',
      relevant: 'give back to the community that\'s supported me',
    },
    supportingGoalIdeas: [
      { title: 'Pick one cause instead of spreading thin', reason: 'Depth with one organization builds momentum faster than scattered one-offs.' },
      { title: 'Put recurring volunteer dates on the calendar', reason: "Treating it like a standing commitment keeps it from sliding." },
    ],
  },
  uncategorized: {
    label: 'Uncategorized',
    colorVar: 'var(--cat-uncategorized)',
    // No keywords — this is the fallback detectCategory() returns when nothing else matches.
    keywords: [],
    example: {
      specific: 'Finish a goal I have been putting off',
      target: 1,
      unit: 'sessions',
      relevant: 'make progress on something that matters to me',
    },
    supportingGoalIdeas: [
      { title: 'Give it a category once you know it better', reason: 'A quick re-read later often makes the right bucket obvious.' },
      { title: 'Break it into one small next step', reason: "Uncategorized goals often just mean it hasn't been pinned down yet." },
    ],
  },
}

/** Maps this app's category keys onto the component library's fixed brand palette, chosen by
 * hue — shared by every component that tints itself per-category (BingoSquare's Tile, the
 * category Chip picker), so there's one mapping to keep in sync, not several copies. */
export const CATEGORY_THEME_COLOR: Record<CategoryKey, ThemeColor> = {
  health: 'emerald',
  career: 'violet',
  finance: 'amber',
  learning: 'cobalt',
  relationships: 'ruby',
  personal: 'forest',
  spiritual: 'wine',
  philanthropy: 'magenta',
  uncategorized: 'slate',
}

/** Idea → category, by keyword match. Falls back to 'uncategorized' when nothing matches. */
export function detectCategory(idea: string): CategoryKey {
  const text = idea.toLowerCase()
  for (const key of Object.keys(CATEGORIES) as CategoryKey[]) {
    if (key === 'uncategorized') continue
    if (CATEGORIES[key].keywords.some((kw) => text.includes(kw))) return key
  }
  return 'uncategorized'
}

export const IDEA_CHIPS = ['Get in shape', 'Save for a house', 'Learn Spanish', 'Get a promotion', 'Read more books']

export const IDEA_PLACEHOLDERS = [
  'get healthier',
  'save for a house',
  'learn spanish',
  'get a promotion',
  'read more books',
  'run a 5k',
]

export const UNIT_OPTIONS = ['km', 'miles', 'kg', 'lbs', '$', 'sessions', 'books', 'lessons', 'pages', '%', 'days']
