import type { AdvisorId } from "../value-objects/advisor-id"

const availabilitySnapshotBrand: unique symbol = Symbol("AvailabilitySnapshot")

export type AdvisorPresence = "online" | "offline"
export type ChannelAvailability = "available" | "unavailable"

export type AvailabilityChannels = Readonly<{
  call: ChannelAvailability
  chat: ChannelAvailability
}>

export type AvailabilitySnapshot = Readonly<{
  advisorId: AdvisorId
  presence: AdvisorPresence
  channels: AvailabilityChannels
  observedAt: Date
  readonly [availabilitySnapshotBrand]: true
}>

export type CreateAvailabilitySnapshotInput = Readonly<{
  advisorId: AdvisorId
  presence: AdvisorPresence
  channels: AvailabilityChannels
  observedAt: Date
}>

/**
 * Creates an availability snapshot and enforces the core invariant: offline
 * advisors cannot be available for Call or Chat.
 */
export function createAvailabilitySnapshot(
  input: CreateAvailabilitySnapshotInput,
): AvailabilitySnapshot {
  const channels: AvailabilityChannels =
    input.presence === "offline"
      ? { call: "unavailable", chat: "unavailable" }
      : {
          call: input.channels.call,
          chat: input.channels.chat,
        }

  return {
    advisorId: input.advisorId,
    presence: input.presence,
    channels,
    observedAt: new Date(input.observedAt.getTime()),
    [availabilitySnapshotBrand]: true,
  }
}
