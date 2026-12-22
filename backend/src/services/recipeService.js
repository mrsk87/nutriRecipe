import { RANKING } from '../clients/spoonacularClient.js'
import { normalizeIngredient } from '../domain/ingredients.js'
import { selectApproximateMatches, selectBestMatches } from '../domain/recipeRanking.js'

/** Finds real recipes for a list of ingredients, relaxing the search when nothing matches well. */
export function createRecipeService({ spoonacular }) {
  return {
    async findRecipes(ingredients, limit) {
      const names = ingredients.map(normalizeIngredient).filter(Boolean)
      const search = (ranking) => spoonacular.findByIngredients(names, { number: limit * 2, ranking })

      const bestMatches = selectBestMatches(await search(RANKING.MINIMIZE_MISSING), limit)
      if (bestMatches.length > 0) return { recipes: bestMatches, isApproximate: false }

      const approximate = selectApproximateMatches(await search(RANKING.MAXIMIZE_USED), limit)
      return { recipes: approximate, isApproximate: true }
    }
  }
}
