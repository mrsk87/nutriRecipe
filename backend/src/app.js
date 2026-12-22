import { createOpenRouterClient } from './clients/openRouterClient.js'
import { createSpoonacularClient } from './clients/spoonacularClient.js'
import { config } from './config/index.js'
import { createApp } from './createApp.js'

const missingKeys = [
  !config.spoonacular.apiKey && 'SPOONACULAR_API_KEY',
  !config.openRouter.apiKey && 'OPENROUTER_API_KEY'
].filter(Boolean)
if (missingKeys.length > 0) console.warn(`Missing environment variables: ${missingKeys.join(', ')}`)

const app = createApp({
  spoonacular: createSpoonacularClient(config.spoonacular),
  llm: createOpenRouterClient(config.openRouter),
  allowedOrigins: config.allowedOrigins
})

app.listen(config.port, () => console.log(`NutriRecipe API listening on port ${config.port}`))
