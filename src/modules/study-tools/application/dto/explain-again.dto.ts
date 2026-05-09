import { z } from 'zod'
import {
  GOVERNANCE_LEVELS,
  GOVERNANCE_LEVEL_VALUES,
} from '../../../../shared/constants/study-levels'

export const explainAgainParamsSchema = z.object({
  id: z.string().uuid(),
})

export const explainAgainBodySchema = z.object({
  focus: z.string().optional(),
  level: z.enum(GOVERNANCE_LEVEL_VALUES).default(GOVERNANCE_LEVELS.BEGINNER),
})

export const explainAgainResponseSchema = z.object({
  explanation: z.string(),
})

export type ExplainAgainParamsDTO = z.infer<typeof explainAgainParamsSchema>
export type ExplainAgainBodyDTO = z.infer<typeof explainAgainBodySchema>
