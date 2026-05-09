export const GOVERNANCE_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
} as const

export const GOVERNANCE_LEVEL_VALUES = [
  GOVERNANCE_LEVELS.BEGINNER,
  GOVERNANCE_LEVELS.INTERMEDIATE,
] as const

export type GovernanceLevel =
  (typeof GOVERNANCE_LEVEL_VALUES)[number]
