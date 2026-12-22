import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import { createChatController } from './controllers/chatController.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import { createChatRoutes } from './routes/chatRoutes.js'
import { createChatService } from './services/chatService.js'
import { createConversationStore } from './services/conversationStore.js'
import { createRecipeService } from './services/recipeService.js'

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000

/** Builds the app from its external dependencies, so tests can pass fake clients. */
export function createApp({ spoonacular, llm, allowedOrigins, requestLimit = 60 }) {
  const chatService = createChatService({
    recipeService: createRecipeService({ spoonacular }),
    llm,
    conversations: createConversationStore()
  })

  const app = express()
  app.set('trust proxy', 1) // Render terminates HTTPS in a proxy
  app.use(helmet())
  app.use(cors({ origin: allowedOrigins }))
  app.use(express.json({ limit: '20kb' }))

  app.get('/api/health', (_req, res) => res.json({ status: 'OK' }))
  app.use(
    '/api/conversations',
    rateLimit({
      windowMs: FIFTEEN_MINUTES_MS,
      limit: requestLimit,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: 'Demasiados pedidos. Tenta daqui a pouco.', type: 'rate_limited', retryable: true }
    }),
    createChatRoutes(createChatController(chatService))
  )

  app.use(notFoundHandler)
  app.use(errorHandler)
  return app
}
