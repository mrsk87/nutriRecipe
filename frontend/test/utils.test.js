import { describe, expect, it } from 'vitest'
import { toApiError } from '../src/services/api.js'
import { extractTitle, parseRichText } from '../src/utils/parseRichText.js'
import { translateIngredient } from '../src/utils/translateIngredient.js'

describe('translateIngredient', () => {
  it.each([
    ['2 tomates', 'tomato'],
    ['300g frango', 'chicken'],
    ['300 g de arroz', 'rice'],
    ['meia cebola grande', 'onion'],
    ['Ovos', 'egg'],
    ['gengibre', 'gengibre'],
    ['lentilhas', 'lentils']
  ])('%s -> %s', (input, expected) => expect(translateIngredient(input)).toBe(expected))
})

describe('parseRichText', () => {
  it('separates bold parts', () => {
    expect(parseRichText('**Arroz**\ncom tomate')).toEqual([
      { text: 'Arroz', bold: true },
      { text: '\ncom tomate', bold: false }
    ])
  })
  it('finds a title with or without bold text', () => {
    expect(extractTitle('Aqui está: **Arroz de tomate** ...')).toBe('Arroz de tomate')
    expect(extractTitle('Arroz simples\nCoze o arroz')).toBe('Arroz simples')
  })
})

describe('toApiError', () => {
  it('keeps the server message and marks network failures as retryable', () => {
    expect(toApiError({ response: { data: { error: 'x', type: 'auth_error', retryable: true } } })).toEqual({ message: 'x', type: 'auth_error', retryable: true })
    expect(toApiError({})).toMatchObject({ type: 'network_error', retryable: true })
  })
})
