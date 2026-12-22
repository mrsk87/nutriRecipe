/** Order matters: the first intent with a matching keyword wins. */
const INTENTS = [
  { type: 'nutrition_estimate', keywords: ['nutri', 'caloria', 'valor', 'proteína'] },
  { type: 'substitution_suggestions', keywords: ['substitu', 'trocar', 'alternativ'] },
  { type: 'recipe_details', keywords: ['detalhe', 'mais', 'completo'] }
]

export function detectIntent(question) {
  const text = question.toLowerCase()
  const match = INTENTS.find(({ keywords }) => keywords.some((keyword) => text.includes(keyword)))
  return match?.type ?? 'general_response'
}
