const moneyCentsBrand: unique symbol = Symbol("MoneyCents")

export type MoneyCents = number & {
  readonly [moneyCentsBrand]: "MoneyCents"
}

/**
 * Creates a cents amount that is safe for domain rates.
 * Rates must stay in integer cents; visual currency formatting belongs outside
 * the domain layer.
 */
export function createMoneyCents(amount: number): MoneyCents {
  if (!Number.isInteger(amount)) {
    throw new Error("Money amount must be an integer number of cents")
  }

  if (amount <= 0) {
    throw new Error("Money amount must be positive")
  }

  return amount as MoneyCents
}
