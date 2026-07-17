import { z } from "zod"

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
    refreshIntervalMs: z.literal(30_000),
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
