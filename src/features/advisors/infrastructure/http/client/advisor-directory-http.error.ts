export type AdvisorDirectoryHttpErrorKind = "network" | "http" | "contract"

export type AdvisorDirectoryHttpErrorOptions = Readonly<{
  kind: AdvisorDirectoryHttpErrorKind
  status?: number
  code?: string
  cause?: unknown
}>

/**
 * Stable fetch-layer error for the advisor directory BFF. Distinguishes transport,
 * HTTP status failures, and contract validation without exposing server internals.
 */
export class AdvisorDirectoryHttpError extends Error {
  readonly kind: AdvisorDirectoryHttpErrorKind
  readonly status?: number
  readonly code?: string

  constructor(message: string, options: AdvisorDirectoryHttpErrorOptions) {
    super(message, { cause: options.cause })
    this.name = "AdvisorDirectoryHttpError"
    this.kind = options.kind
    this.status = options.status
    this.code = options.code
  }
}
