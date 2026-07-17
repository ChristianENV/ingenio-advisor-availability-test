export type AdvisorChannel = "call" | "chat"

export type AdvisorSupportedChannels = Readonly<Record<AdvisorChannel, boolean>>

export function supportsAtLeastOneChannel(channels: AdvisorSupportedChannels): boolean {
  return channels.call || channels.chat
}
