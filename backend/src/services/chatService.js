import { detectIntent } from '../domain/questionIntent.js'
import { AppError } from '../errors.js'
import { buildAdaptedRecipePrompt } from '../prompts/adaptedRecipePrompt.js'
import { buildQuestionPrompt } from '../prompts/questionPrompt.js'

const NO_RECIPES_MESSAGE =
  'Não encontrei receitas com esses ingredientes. Confirma se estão bem escritos ou tenta com outros mais comuns, como frango, arroz ou tomate.'

/** The two steps of the conversation: suggest a recipe, then answer questions about it. */
export function createChatService({ recipeService, llm, conversations }) {
  return {
    async suggestRecipe({ ingredients, originalIngredients = ingredients, numberOfSuggestions }) {
      const { recipes, isApproximate } = await recipeService.findRecipes(ingredients, numberOfSuggestions)
      if (recipes.length === 0) return { type: 'no_recipes_found', message: NO_RECIPES_MESSAGE }

      const content = await llm.ask(buildAdaptedRecipePrompt(originalIngredients, recipes))
      const conversationId = conversations.save({ content, ingredients: originalIngredients })
      return {
        type: isApproximate ? 'adapted_recipe_approximate' : 'adapted_recipe',
        message: content,
        conversationId
      }
    },

    async answerQuestion({ conversationId, question }) {
      const recipe = conversations.get(conversationId)
      if (!recipe) {
        throw new AppError('Esta conversa expirou. Começa de novo com os teus ingredientes.', {
          status: 404,
          type: 'conversation_expired'
        })
      }
      const intent = detectIntent(question)
      const message = await llm.ask(buildQuestionPrompt({ intent, question, recipe }))
      return { type: intent, message }
    },

    endConversation(conversationId) {
      conversations.remove(conversationId)
    }
  }
}
