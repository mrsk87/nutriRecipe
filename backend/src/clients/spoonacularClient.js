import axios from 'axios'
import { toUpstreamError } from '../errors.js'

const TIMEOUT_MS = 15_000
export const RANKING = { MAXIMIZE_USED: 1, MINIMIZE_MISSING: 2 }

export function createSpoonacularClient({ apiKey, baseURL }) {
  const http = axios.create({ baseURL, timeout: TIMEOUT_MS })

  return {
    async findByIngredients(ingredients, { number, ranking }) {
      try {
        const { data } = await http.get('/recipes/findByIngredients', {
          params: { apiKey, ingredients: ingredients.join(','), number, ranking, ignorePantry: true }
        })
        return data
      } catch (error) {
        throw toUpstreamError(error, 'receitas')
      }
    }
  }
}
