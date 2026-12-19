export function trackAmazonProductClick(itemId: string, itemName: string): void {
  try {
    window.goatcounter?.count({
      path: `click/${itemId}`,
      title: `Click: ${itemName}`,
      event: true,
    })
  } catch {
    // Analytics must never block or delay opening the Amazon link.
  }
}
