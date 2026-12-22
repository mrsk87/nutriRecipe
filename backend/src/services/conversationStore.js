import { randomUUID } from 'node:crypto'

const ONE_DAY_MS = 24 * 60 * 60 * 1000
const MAX_CONVERSATIONS = 1000

/**
 * Keeps conversations in memory: they are lost when the server restarts.
 * To persist them, implement save/get/remove on top of a database.
 */
export function createConversationStore({ ttlMs = ONE_DAY_MS, maxSize = MAX_CONVERSATIONS, now = Date.now } = {}) {
  const conversations = new Map()

  function removeExpired() {
    for (const [id, { expiresAt }] of conversations) {
      if (expiresAt <= now()) conversations.delete(id)
    }
  }

  function removeOldestIfFull() {
    if (conversations.size >= maxSize) conversations.delete(conversations.keys().next().value)
  }

  return {
    save(recipe) {
      removeExpired()
      removeOldestIfFull()
      const id = randomUUID()
      conversations.set(id, { recipe, expiresAt: now() + ttlMs })
      return id
    },
    get(id) {
      removeExpired()
      return conversations.get(id)?.recipe
    },
    remove(id) {
      conversations.delete(id)
    }
  }
}
