import type { Clock } from "../../application/ports/clock"

/**
 * Production clock backed by the system time. Each call returns a fresh Date
 * instance without shared mutable state.
 */
export function createSystemClock(): Clock {
  return {
    now() {
      return new Date()
    },
  }
}
