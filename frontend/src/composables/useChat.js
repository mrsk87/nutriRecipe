import { computed, ref } from 'vue'
import { WELCOME_MESSAGE } from '../data/messages.js'
import { api } from '../services/api.js'
import { translateIngredient } from '../utils/translateIngredient.js'

let lastMessageId = 0
const createMessage = (author, content, extra = {}) => ({ id: ++lastMessageId, author, content, ...extra })

export function useChat(client = api) {
  const messages = ref([createMessage('bot', WELCOME_MESSAGE)])
  const conversationId = ref(null)
  const loadingText = ref('')
  const isLoading = computed(() => loadingText.value !== '')
  const hasRecipe = computed(() => conversationId.value !== null)

  /** Runs a request, shows its answer and turns a failure into a message with a retry. */
  async function run(text, request) {
    if (isLoading.value) return
    loadingText.value = text
    try {
      const response = await request()
      messages.value.push(createMessage('bot', response.message, { kind: response.type }))
      if (response.conversationId) conversationId.value = response.conversationId
    } catch (error) {
      if (error.type === 'conversation_expired') conversationId.value = null
      const retry = error.retryable ? () => run(text, request) : null
      messages.value.push(createMessage('bot', error.message, { kind: 'error', retry }))
    } finally {
      loadingText.value = ''
    }
  }

  function suggestRecipe(ingredients) {
    const original = [...ingredients]
    messages.value.push(createMessage('user', original.join(', ')))
    return run('A procurar e a adaptar uma receita...', () =>
      client.suggestRecipe(original.map(translateIngredient), original)
    )
  }

  function askQuestion(question) {
    messages.value.push(createMessage('user', question))
    const id = conversationId.value
    return run('A pensar na resposta...', () => client.askQuestion(id, question))
  }

  function retry(message) {
    messages.value = messages.value.filter(({ id }) => id !== message.id)
    return message.retry()
  }

  function reset() {
    // The conversation also expires on the server, so a failure here can be ignored.
    if (conversationId.value) client.endConversation(conversationId.value).catch(() => {})
    conversationId.value = null
    messages.value = [createMessage('bot', WELCOME_MESSAGE)]
  }

  return { messages, loadingText, isLoading, hasRecipe, suggestRecipe, askQuestion, retry, reset }
}
