export const LOW_STOCK_THRESHOLD = 10

export function isLowStock(quantity) {
  return Number(quantity) <= LOW_STOCK_THRESHOLD
}

export function formatPrice(price) {
  const numericPrice = Number(price)
  if (Number.isNaN(numericPrice)) {
    return '$0.00'
  }
  return `$${numericPrice.toFixed(2)}`
}
