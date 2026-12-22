export function formatPrice(value) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', { dateStyle: 'medium' })
}