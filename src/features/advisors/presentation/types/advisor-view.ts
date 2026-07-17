/**
 * Advisor presence as shown in the directory UI.
 * Distinct from future administrative active/inactive record state.
 */
export type AdvisorPresenceView = "online" | "offline"

export type AdvisorChannelStatusView = {
  /** Fully-resolved, display-ready label, e.g. "Call available". */
  label: string
  available: boolean
}

export type AdvisorCallActionView = {
  label: "CALL NOW" | "CALL LATER"
  disabled: boolean
}

export type AdvisorChatActionView = {
  label: "CHAT NOW" | "CHAT LATER"
  disabled: boolean
}

export type AdvisorAvatarView = {
  /** Local public path, or null to use the initials fallback. */
  imageUrl: string | null
  imageAlt: string
  initials: string
}

/**
 * Display-ready props for a single advisor row.
 *
 * Presentational contract only: values are already resolved and formatted.
 * Components must not fetch, poll, parse DTOs, format prices, or derive
 * business rules from these values.
 */
export type AdvisorCardViewProps = {
  id: string
  name: string
  avatar: AdvisorAvatarView
  presence: AdvisorPresenceView
  rateAmountLabel: string
  rateUnitLabel: string
  callStatus: AdvisorChannelStatusView
  chatStatus: AdvisorChannelStatusView
  callAction: AdvisorCallActionView
  chatAction: AdvisorChatActionView
  isRefreshing?: boolean
  onCall?: (advisorId: string) => void
  onChat?: (advisorId: string) => void
}

export type AdvisorLiveConnectionStatus =
  "live" | "updating" | "delayed" | "connecting" | "unavailable"

/** High-level state the list can be rendered in. */
export type AdvisorListStatus = "loading" | "ready" | "empty" | "error"

/**
 * Presence filter options for the directory toolbar.
 * `"all"` means no presence constraint.
 */
export type AdvisorPresenceFilter = "all" | AdvisorPresenceView

export type AdvisorDirectoryViewProps = {
  status?: AdvisorListStatus
  advisors: AdvisorCardViewProps[]
  /** Total advisors before local search/filter (for result summaries). */
  totalCount?: number
  /** Non-blocking background refresh: keep content, announce via live region. */
  isRefreshing?: boolean
  connectionStatus?: AdvisorLiveConnectionStatus
  generatedAt?: string
  hasBackgroundError?: boolean
  lastUpdatedLabel?: string
  searchQuery?: string
  onSearchQueryChange?: (query: string) => void
  onClearSearch?: () => void
  presenceFilter?: AdvisorPresenceFilter
  onPresenceFilterChange?: (filter: AdvisorPresenceFilter) => void
  filterCounts?: {
    all: number
    online: number
    offline: number
  }
  hasActiveFilters?: boolean
  onClearFilters?: () => void
  onCall?: (advisorId: string) => void
  onChat?: (advisorId: string) => void
  onRetry?: () => void
}
