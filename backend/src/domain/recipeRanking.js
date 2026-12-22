const MIN_COMPATIBILITY = 0.5
const MAX_MISSING_INGREDIENTS = 3

/** Share of the recipe's ingredients that the user already has, from 0 to 1. */
export function compatibility({ usedIngredientCount, missedIngredientCount }) {
  const total = usedIngredientCount + missedIngredientCount
  return total === 0 ? 0 : usedIngredientCount / total
}

/** Recipes the user can almost cook already, best match first. */
export function selectBestMatches(recipes, limit) {
  return recipes
    .filter((recipe) => compatibility(recipe) >= MIN_COMPATIBILITY)
    .filter((recipe) => recipe.missedIngredientCount <= MAX_MISSING_INGREDIENTS)
    .sort((a, b) => compatibility(b) - compatibility(a))
    .slice(0, limit)
}

/** Fallback: any recipe that uses at least one of the ingredients. */
export function selectApproximateMatches(recipes, limit) {
  return recipes
    .filter((recipe) => recipe.usedIngredientCount > 0)
    .sort((a, b) => b.usedIngredientCount - a.usedIngredientCount)
    .slice(0, limit)
}
