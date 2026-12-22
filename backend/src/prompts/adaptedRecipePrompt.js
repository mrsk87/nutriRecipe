const MAX_RECIPES = 3

const describeIngredient = ({ amount, unit, name }) => [amount, unit, name].filter(Boolean).join(' ')
const describeList = (ingredients) => ingredients.map(describeIngredient).join(', ')

function describeRecipe(recipe, index) {
  return `RECEITA ${index + 1}: ${recipe.title}
Ingredientes originais: ${describeList([...recipe.usedIngredients, ...recipe.missedIngredients])}
Ingredientes que o utilizador tem: ${describeList(recipe.usedIngredients)}`
}

export function buildAdaptedRecipePrompt(ingredients, recipes) {
  return `És um chef português criativo e prático. O utilizador tem exatamente: ${ingredients.join(', ')}

Baseia-te nestas receitas reais:

${recipes.slice(0, MAX_RECIPES).map(describeRecipe).join('\n\n')}

Instruções:
1. Escolhe a receita que melhor se adapta aos ingredientes disponíveis.
2. Ajusta as quantidades proporcionalmente ao que o utilizador tem.
3. Remove os ingredientes em falta ou sugere substitutos simples.

Formato obrigatório:
**[Título da receita adaptada]**

[Descrição com as quantidades ajustadas e o modo de preparação básico]

Não uses links nem listas numeradas. Máximo 150 palavras, em português de Portugal.`
}
