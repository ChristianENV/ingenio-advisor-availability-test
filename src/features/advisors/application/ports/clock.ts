/**
 * Time source port so polling and snapshot behavior can be tested with a
 * deterministic clock.
 */
export type Clock = Readonly<{
  now(): Date
}>
