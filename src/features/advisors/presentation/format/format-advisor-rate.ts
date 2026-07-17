const rateFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** Formats integer cents as a USD display amount (e.g. 499 → "$4.99"). */
export function formatAdvisorRateAmount(ratePerMinuteCents: number): string {
  return rateFormatter.format(ratePerMinuteCents / 100)
}
