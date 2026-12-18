// Each unit counts once, regardless of product or variation.
export function qualifiesForFreeShipping(setting: string | null | undefined, items: readonly { quantity: number }[]) {
  return setting === "true" && items.reduce((sum, item) => sum + item.quantity, 0) >= 2;
}
