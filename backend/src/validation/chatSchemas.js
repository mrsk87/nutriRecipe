import { z } from 'zod'

const ingredientList = z.array(z.string().trim().min(1).max(80)).min(1).max(20)

export const suggestRecipeSchema = z.object({
  body: z.object({
    ingredients: ingredientList,
    originalIngredients: ingredientList.optional(),
    numberOfSuggestions: z.number().int().min(1).max(5).default(3)
  })
})

export const conversationSchema = z.object({
  params: z.object({ conversationId: z.string().uuid() })
})

export const askQuestionSchema = conversationSchema.extend({
  body: z.object({ question: z.string().trim().min(1).max(500) })
})
