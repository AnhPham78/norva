export const formatVND = (amount: number): string =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
    .format(amount)
    .replace('₫', '₫')

export const formatVNDShort = (amount: number): string => {
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(1)}M₫`
  if (amount >= 1_000) return `${(amount / 1_000).toFixed(0)}K₫`
  return `${amount}₫`
}
