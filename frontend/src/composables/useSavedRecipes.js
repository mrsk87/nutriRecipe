import { ref } from 'vue'
import { extractTitle } from '../utils/parseRichText.js'

const STORAGE_KEY = 'nutrirecipe.saved'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function persist(recipes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes))
  } catch {
    // Private mode or full storage: the list still works until the page is closed.
  }
}

/** Recipes saved in this browser only. */
export function useSavedRecipes() {
  const recipes = ref(load())

  const isSaved = (content) => recipes.value.some((recipe) => recipe.content === content)

  function remove(content) {
    recipes.value = recipes.value.filter((recipe) => recipe.content !== content)
    persist(recipes.value)
  }

  function toggle(content) {
    if (isSaved(content)) {
      remove(content)
      return
    }
    recipes.value = [{ title: extractTitle(content), content }, ...recipes.value]
    persist(recipes.value)
  }

  return { recipes, isSaved, toggle, remove }
}
