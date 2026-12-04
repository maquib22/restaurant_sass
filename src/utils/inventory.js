export function getStockRemaining(item) {
  return Math.max(0, Number(item.stockRemaining) || 0);
}

export function isItemAvailable(item) {
  return Boolean(item.available) && getStockRemaining(item) > 0;
}
