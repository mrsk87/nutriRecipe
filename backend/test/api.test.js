import assert from 'node:assert/strict'
import { after, before, beforeEach, test } from 'node:test'
import { createApp } from '../src/createApp.js'
import { toUpstreamError } from '../src/errors.js'

const matchingRecipe = {
  title: 'Tomato Rice',
  usedIngredientCount: 2,
  missedIngredientCount: 0,
  usedIngredients: [{ amount: 2, unit: 'cups', name: 'rice' }],
  missedIngredients: []
}

let server
let baseURL
let recipes
let prompts
let llmError

before(async () => {
  const app = createApp({
    spoonacular: { findByIngredients: async () => recipes },
    llm: {
      ask: async (prompt) => {
        if (llmError) throw llmError
        prompts.push(prompt)
        return 'Resposta da IA'
      }
    },
    allowedOrigins: ['http://frontend.test'],
    requestLimit: 1000
  })
  server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  baseURL = `http://127.0.0.1:${server.address().port}/api`
})

after(() => server.close())
beforeEach(() => {
  recipes = [matchingRecipe]
  prompts = []
  llmError = undefined
})

async function request(method, path, body) {
  const response = await fetch(baseURL + path, {
    method,
    headers: { 'Content-Type': 'application/json', Origin: 'http://frontend.test' },
    body: body && JSON.stringify(body)
  })
  return { status: response.status, headers: response.headers, body: response.status === 204 ? null : await response.json() }
}
const start = (body = { ingredients: ['rice', 'tomato'], originalIngredients: ['arroz', 'tomate'] }) =>
  request('POST', '/conversations', body)

test('health check responds', async () => {
  assert.deepEqual((await request('GET', '/health')).body, { status: 'OK' })
})

test('suggests a recipe, answers a question and ends the conversation', async () => {
  const { status, headers, body } = await start()
  assert.equal(status, 200)
  assert.equal(headers.get('access-control-allow-origin'), 'http://frontend.test')
  assert.equal(body.type, 'adapted_recipe')
  assert.match(prompts[0], /arroz, tomate/)

  const path = `/conversations/${body.conversationId}`
  const answer = await request('POST', `${path}/questions`, { question: 'Quantas calorias tem?' })
  assert.equal(answer.body.type, 'nutrition_estimate')

  assert.equal((await request('DELETE', path)).status, 204)
  const expired = await request('POST', `${path}/questions`, { question: 'E agora?' })
  assert.equal(expired.status, 404)
  assert.equal(expired.body.type, 'conversation_expired')
})

test('falls back to approximate recipes', async () => {
  recipes = [{ ...matchingRecipe, usedIngredientCount: 1, missedIngredientCount: 6 }]
  assert.equal((await start()).body.type, 'adapted_recipe_approximate')
})

test('explains when there are no recipes, without calling the LLM', async () => {
  recipes = []
  const { body } = await start()
  assert.equal(body.type, 'no_recipes_found')
  assert.equal(body.conversationId, undefined)
  assert.equal(prompts.length, 0)
})

test('rejects invalid input', async () => {
  for (const body of [{}, { ingredients: [] }, { ingredients: ['x'.repeat(81)] }, { ingredients: ['rice'], numberOfSuggestions: 99 }]) {
    assert.equal((await start(body)).status, 400)
  }
  assert.equal((await request('POST', '/conversations/not-an-id/questions', { question: 'olá' })).status, 400)
})

test('reports upstream failures without leaking details', async () => {
  llmError = toUpstreamError(Object.assign(new Error('secret-key'), { response: { status: 401 } }), 'IA')
  const { status, body } = await start()
  assert.equal(status, 503)
  assert.equal(body.type, 'auth_error')
  assert.equal(body.retryable, true)
  assert.doesNotMatch(JSON.stringify(body), /secret-key/)
})
