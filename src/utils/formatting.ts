export const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export const compactCurrencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
})

export const numberFormatter = new Intl.NumberFormat('en-US')

export const formatCurrency = (value: number) => currencyFormatter.format(value)
export const formatCompactCurrency = (value: number) => compactCurrencyFormatter.format(value)
export const formatNumber = (value: number) => numberFormatter.format(Math.round(value))
export const formatPercent = (value: number) => `${value.toFixed(0)}%`
export const formatPercentOneDecimal = (value: number) => `${value.toFixed(1)}%`
export const formatScore = (value: number) => value.toFixed(1)
export const formatMultiple = (value: number) => `${value.toFixed(1)}x`
export const formatMillions = (value: number) => `$${(value / 1_000_000).toFixed(1)}M`
export const formatBillions = (value: number) => `$${(value / 1_000_000_000).toFixed(2)}B`
