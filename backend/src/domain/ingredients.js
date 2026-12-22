const QUANTITY_PATTERNS = [
  /^\d+([.,]\d+)?\s*(kg|quilos?|gramas?|gr|g|ml|l)\s+/i,
  /^\d+\s*(unidades?|un)\s+/i,
  /^\d+\s+/,
  /^(meia|meio)\s+/i
]
const SIZE_PATTERN = /\s+(pequen[oa]s?|médi[oa]s?|grandes?)$/i

/** "300g Frango" -> "frango" */
export function normalizeIngredient(ingredient) {
  const withoutQuantity = QUANTITY_PATTERNS.reduce(
    (text, pattern) => text.replace(pattern, ''),
    ingredient.toLowerCase().trim()
  )
  return withoutQuantity.replace(SIZE_PATTERN, '').trim()
}
