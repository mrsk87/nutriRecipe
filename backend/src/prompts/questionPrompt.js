const TASKS = {
  recipe_details: {
    task: 'Dá mais detalhes práticos: dicas de preparação, tempos de cozedura, como verificar se está pronto e como apresentar.',
    maxWords: 120
  },
  nutrition_estimate: {
    task: 'Faz uma estimativa nutricional básica. Explica que é apenas uma estimativa e que varia com a preparação.',
    maxWords: 100
  },
  substitution_suggestions: {
    task: 'Sugere substituições ou variações com ingredientes comuns em casa.',
    maxWords: 100
  },
  general_response: {
    task: 'Responde de forma útil e específica. Se não tiveres a certeza, diz isso.',
    maxWords: 80
  }
}

export function buildQuestionPrompt({ intent, question, recipe }) {
  const { task, maxWords } = TASKS[intent]
  return `És um chef português prestável. O utilizador perguntou: "${question}"

Receita adaptada:
${recipe.content}

Ingredientes disponíveis: ${recipe.ingredients.join(', ')}

${task}
Máximo ${maxWords} palavras, em português de Portugal.`
}
