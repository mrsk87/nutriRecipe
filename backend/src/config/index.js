import 'dotenv/config'

const DEFAULT_ORIGINS = 'http://localhost:5173,https://nutrirecipe-front.onrender.com'

/** Every environment variable is read here, so the rest of the code never touches process.env. */
export const config = {
  port: Number(process.env.PORT) || 3000,
  allowedOrigins: (process.env.ALLOWED_ORIGINS || DEFAULT_ORIGINS).split(',').map((origin) => origin.trim()),
  spoonacular: {
    apiKey: process.env.SPOONACULAR_API_KEY,
    baseURL: 'https://api.spoonacular.com'
  },
  openRouter: {
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: 'https://openrouter.ai/api/v1',
    model: process.env.OPENROUTER_MODEL || 'google/gemma-3n-e4b-it:free'
  }
}
