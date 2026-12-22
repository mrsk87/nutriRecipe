import axios from 'axios'
import { AppError, toUpstreamError } from '../errors.js'

const TIMEOUT_MS = 45_000

export function createOpenRouterClient({ apiKey, baseURL, model }) {
  const http = axios.create({
    baseURL,
    timeout: TIMEOUT_MS,
    headers: { Authorization: `Bearer ${apiKey}`, 'X-Title': 'NutriRecipe' }
  })

  return {
    async ask(prompt) {
      const text = await requestCompletion(http, model, prompt)
      if (!text) {
        throw new AppError('O serviço de IA devolveu uma resposta vazia. Tenta novamente.', {
          status: 503,
          type: 'server_error',
          retryable: true
        })
      }
      return text
    }
  }
}

async function requestCompletion(http, model, prompt) {
  try {
    const { data } = await http.post('/chat/completions', {
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 500
    })
    return data.choices?.[0]?.message?.content?.trim()
  } catch (error) {
    throw toUpstreamError(error, 'IA')
  }
}
