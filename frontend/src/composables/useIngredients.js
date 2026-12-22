import { ref } from 'vue'

export const MAX_INGREDIENTS = 20

export function useIngredients() {
  const ingredients = ref([])

  function add(name) {
    const ingredient = name.trim()
    const isRepeated = ingredients.value.some((item) => item.toLowerCase() === ingredient.toLowerCase())
    if (!ingredient || isRepeated || ingredients.value.length >= MAX_INGREDIENTS) return
    ingredients.value.push(ingredient)
  }

  const remove = (name) => {
    ingredients.value = ingredients.value.filter((item) => item !== name)
  }

  const clear = () => {
    ingredients.value = []
  }

  return { ingredients, add, remove, clear }
}
