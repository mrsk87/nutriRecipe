import assert from 'node:assert/strict'
import { test } from 'node:test'
import { normalizeIngredient } from '../src/domain/ingredients.js'
import { detectIntent } from '../src/domain/questionIntent.js'
import { compatibility, selectApproximateMatches, selectBestMatches } from '../src/domain/recipeRanking.js'
import { createConversationStore } from '../src/services/conversationStore.js'

const recipe = (title, usedIngredientCount, missedIngredientCount) => ({ title, usedIngredientCount, missedIngredientCount })

test('normalizeIngredient removes quantities and sizes but keeps the name', () => {
  const cases = { '300g Frango': 'frango', '2 tomates': 'tomates', 'meia cebola': 'cebola', '1,5 kg batata grande': 'batata', gengibre: 'gengibre' }
  for (const [input, expected] of Object.entries(cases)) assert.equal(normalizeIngredient(input), expected)
})

test('compatibility handles recipes without ingredients', () => {
  assert.equal(compatibility(recipe('empty', 0, 0)), 0)
  assert.equal(compatibility(recipe('half', 2, 2)), 0.5)
})

test('selectBestMatches drops weak matches and sorts by compatibility', () => {
  const recipes = [recipe('half', 2, 2), recipe('weak', 1, 5), recipe('full', 3, 0), recipe('too many missing', 6, 4)]
  assert.deepEqual(selectBestMatches(recipes, 5).map(({ title }) => title), ['full', 'half'])
})

test('selectApproximateMatches needs at least one ingredient', () => {
  const recipes = [recipe('none', 0, 3), recipe('one', 1, 8), recipe('two', 2, 9)]
  assert.deepEqual(selectApproximateMatches(recipes, 5).map(({ title }) => title), ['two', 'one'])
})

test('detectIntent prefers the specific intent over a generic "mais"', () => {
  assert.equal(detectIntent('Quantas calorias a mais tem?'), 'nutrition_estimate')
  assert.equal(detectIntent('Posso trocar o arroz?'), 'substitution_suggestions')
  assert.equal(detectIntent('Dá-me mais detalhes'), 'recipe_details')
  assert.equal(detectIntent('Serve para o jantar?'), 'general_response')
})

test('conversations expire and the oldest is dropped when the store is full', () => {
  let time = 0
  const store = createConversationStore({ ttlMs: 10, maxSize: 2, now: () => time })
  const [first, second, third] = ['a', 'b', 'c'].map((content) => store.save({ content }))
  assert.equal(store.get(first), undefined)
  assert.equal(store.get(second).content, 'b')
  time = 10
  assert.equal(store.get(third), undefined)
})
