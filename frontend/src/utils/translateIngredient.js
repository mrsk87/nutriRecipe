import { INGREDIENTS_PT_EN } from '../data/ingredients.js'

const QUANTITY = /^(\d+([.,]\d+)?\s*((kg|quilos?|gramas?|gr|g|ml|l|unidades?|un)\s+)?|(meia|meio)\s+)(de\s+)?/i
const SIZE = /\s+(pequen[oa]s?|médi[oa]s?|grandes?)$/i

/** "2 tomates grandes" -> "tomato". Unknown ingredients are returned without the quantity. */
export function translateIngredient(ingredient) {
  const name = ingredient.toLowerCase().trim().replace(QUANTITY, '').replace(SIZE, '').trim()
  const singular = name.replace(/s$/, '')
  return INGREDIENTS_PT_EN[name] ?? INGREDIENTS_PT_EN[singular] ?? name
}
