const advisorIdBrand: unique symbol = Symbol("AdvisorId")

export type AdvisorId = string & {
  readonly [advisorIdBrand]: "AdvisorId"
}

/**
 * Normalizes external advisor identifiers into non-empty domain identifiers.
 */
export function createAdvisorId(value: string | number): AdvisorId {
  const id = String(value).trim()

  if (id.length === 0) {
    throw new Error("Advisor id cannot be empty")
  }

  return id as AdvisorId
}
