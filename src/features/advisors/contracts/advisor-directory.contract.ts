import { z } from "zod"

import { ADVISOR_REFRESH_INTERVAL_MS } from "../application/advisor-refresh-interval"
import type { AdvisorDirectoryDto } from "../application/dtos/advisor-directory.dto"

const channelAvailabilitySchema = z.enum(["available", "unavailable"])
const presenceSchema = z.enum(["online", "offline"])

export const advisorDirectoryItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  avatarUrl: z.string().nullable(),
  ratePerMinuteCents: z.number().int().positive(),
  presence: presenceSchema,
  channels: z.object({
    call: channelAvailabilitySchema,
    chat: channelAvailabilitySchema,
  }),
})

export const advisorDirectoryResponseSchema = z.object({
  data: z.array(advisorDirectoryItemSchema),
  meta: z.object({
    generatedAt: z.iso.datetime(),
    refreshIntervalMs: z.literal(ADVISOR_REFRESH_INTERVAL_MS),
  }),
})

export const advisorDirectoryErrorSchema = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
  }),
})

export type AdvisorDirectoryResponse = z.infer<typeof advisorDirectoryResponseSchema>
export type AdvisorDirectoryErrorResponse = z.infer<typeof advisorDirectoryErrorSchema>

/** Ensures the Zod contract stays structurally aligned with the application DTO. */
export type AdvisorDirectoryHttpResponse = AdvisorDirectoryResponse & AdvisorDirectoryDto
