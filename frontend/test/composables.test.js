import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useChat } from '../src/composables/useChat.js'
import { useIngredients } from '../src/composables/useIngredients.js'
import { useSavedRecipes } from '../src/composables/useSavedRecipes.js'

const recipe = { type: 'adapted_recipe', message: '**Arroz**', conversationId: 'abc' }
const fakeClient = (overrides = {}) => ({
  suggestRecipe: vi.fn().mockResolvedValue(recipe),
  askQuestion: vi.fn().mockResolvedValue({ type: 'general_response', message: 'Sim' }),
  endConversation: vi.fn().mockResolvedValue(),
  ...overrides
})

describe('useChat', () => {
  it('goes from ingredients to a recipe, a question and a new start', async () => {
    const client = fakeClient()
    const chat = useChat(client)

    await chat.suggestRecipe(['2 tomates'])
    expect(client.suggestRecipe).toHaveBeenCalledWith(['tomato'], ['2 tomates'])
    expect(chat.hasRecipe.value).toBe(true)

    await chat.askQuestion('Posso congelar?')
    expect(client.askQuestion).toHaveBeenCalledWith('abc', 'Posso congelar?')
    expect(chat.messages.value.at(-1).content).toBe('Sim')

    chat.reset()
    expect(client.endConversation).toHaveBeenCalledWith('abc')
    expect(chat.messages.value).toHaveLength(1)
  })

  it('replaces a retryable error with the answer', async () => {
    const suggestRecipe = vi.fn().mockRejectedValueOnce({ message: 'Falhou', type: 'server_error', retryable: true }).mockResolvedValue(recipe)
    const chat = useChat(fakeClient({ suggestRecipe }))

    await chat.suggestRecipe(['arroz'])
    const error = chat.messages.value.at(-1)
    expect(error.kind).toBe('error')

    await chat.retry(error)
    expect(chat.messages.value.map(({ kind }) => kind)).toEqual([undefined, undefined, 'adapted_recipe'])
  })

  it('asks for ingredients again when the conversation expired', async () => {
    const askQuestion = vi.fn().mockRejectedValue({ message: 'Expirou', type: 'conversation_expired', retryable: false })
    const chat = useChat(fakeClient({ askQuestion }))
    await chat.suggestRecipe(['arroz'])
    await chat.askQuestion('Olá?')
    expect(chat.hasRecipe.value).toBe(false)
  })
})

describe('useIngredients', () => {
  it('ignores empty and repeated names', () => {
    const { ingredients, add, remove } = useIngredients()
    ;['arroz', ' Arroz ', '', 'ovos'].forEach(add)
    expect(ingredients.value).toEqual(['arroz', 'ovos'])
    remove('arroz')
    expect(ingredients.value).toEqual(['ovos'])
  })
})

describe('useSavedRecipes', () => {
  beforeEach(() => localStorage.clear())

  it('survives a reload and toggles off', () => {
    useSavedRecipes().toggle('**Arroz** bom')
    const reloaded = useSavedRecipes()
    expect(reloaded.recipes.value[0].title).toBe('Arroz')
    reloaded.toggle('**Arroz** bom')
    expect(useSavedRecipes().recipes.value).toEqual([])
  })

  it('ignores corrupted storage', () => {
    localStorage.setItem('nutrirecipe.saved', '{broken')
    expect(useSavedRecipes().recipes.value).toEqual([])
  })
})
