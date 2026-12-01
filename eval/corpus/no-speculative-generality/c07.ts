export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

function formatPriceLegacy(cents: number): string {
  return "USD " + Math.floor(cents / 100) + "." + String(cents % 100).padStart(2, "0");
}
