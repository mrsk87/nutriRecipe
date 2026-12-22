import { Router } from 'express'
import { asyncHandler } from '../middleware/asyncHandler.js'
import { validate } from '../middleware/validate.js'
import { askQuestionSchema, conversationSchema, suggestRecipeSchema } from '../validation/chatSchemas.js'

export function createChatRoutes(controller) {
  const router = Router()
  router.post('/', validate(suggestRecipeSchema), asyncHandler(controller.suggestRecipe))
  router.post('/:conversationId/questions', validate(askQuestionSchema), asyncHandler(controller.askQuestion))
  router.delete('/:conversationId', validate(conversationSchema), asyncHandler(controller.endConversation))
  return router
}
