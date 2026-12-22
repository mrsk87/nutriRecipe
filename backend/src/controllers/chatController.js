/** Translates HTTP into service calls. No business rules here. */
export function createChatController(chatService) {
  return {
    async suggestRecipe(req, res) {
      res.json(await chatService.suggestRecipe(req.valid.body))
    },

    async askQuestion(req, res) {
      const { conversationId } = req.valid.params
      const { question } = req.valid.body
      res.json(await chatService.answerQuestion({ conversationId, question }))
    },

    async endConversation(req, res) {
      chatService.endConversation(req.valid.params.conversationId)
      res.status(204).end()
    }
  }
}
