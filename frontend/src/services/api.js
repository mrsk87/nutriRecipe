import axios from 'axios'

// The free Render plan can take around a minute to wake up.
const TIMEOUT_MS = 90_000

const http = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: TIMEOUT_MS })

/** Every failure leaves this module with the same shape: { message, type, retryable }. */
export function toApiError({ response }) {
  if (!response) {
    return { message: 'Não foi possível contactar o servidor. Tenta novamente.', type: 'network_error', retryable: true }
  }
  const { error, type = 'unknown', retryable = false } = response.data ?? {}
  return { message: error ?? 'Ocorreu um erro no servidor.', type, retryable }
}

async function send(request) {
  try {
    return (await request).data
  } catch (error) {
    throw toApiError(error)
  }
}

export const api = {
  suggestRecipe: (ingredients, originalIngredients) =>
    send(http.post('/conversations', { ingredients, originalIngredients })),
  askQuestion: (conversationId, question) =>
    send(http.post(`/conversations/${conversationId}/questions`, { question })),
  endConversation: (conversationId) => send(http.delete(`/conversations/${conversationId}`))
}
