export default function formatCurrency(amount, restaurant) {
  return new Intl.NumberFormat(restaurant.locale, {
    style: 'currency',
    currency: restaurant.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
