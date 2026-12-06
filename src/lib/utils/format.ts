export function formatPrice(price: number | string | undefined | null): string {
  if (price === undefined || price === null) return "0";
  const num = typeof price === "string" ? parseFloat(price) : price;
  if (isNaN(num)) return "0";
  const rounded = Math.round(num);
  if (rounded < 1000) return "0";
  return rounded.toLocaleString("en-US");
}

/** Prices are whole thousands of dinars; nothing smaller is used in practice. */
export function roundToThousand(amount: number): number {
  return Math.round(amount / 1000) * 1000;
}
