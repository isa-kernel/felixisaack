// Keeps FAQ answers working after prices were removed from the copy.
export function softenPrices(text: string) {
  return text
    .replace(/\bstarts from \{price\}/g, "is priced to fit your budget")
    .replace(/\bstart from \{price\}/g, "are priced to fit your budget");
}