<script setup>
import { useTemplateRef } from 'vue'
import AppHeader from './components/AppHeader.vue'
import IngredientForm from './components/IngredientForm.vue'
import MessageList from './components/MessageList.vue'
import QuestionForm from './components/QuestionForm.vue'
import SavedRecipes from './components/SavedRecipes.vue'
import { useChat } from './composables/useChat.js'
import { useIngredients } from './composables/useIngredients.js'
import { useSavedRecipes } from './composables/useSavedRecipes.js'

const { ingredients, add, remove, clear } = useIngredients()
const { messages, loadingText, isLoading, hasRecipe, suggestRecipe, askQuestion, retry, reset } = useChat()
const saved = useSavedRecipes()
const savedRecipes = saved.recipes
const savedDialog = useTemplateRef('savedDialog')

function startOver() {
  reset()
  clear()
}
</script>

<template>
  <main class="app">
    <AppHeader :saved-count="savedRecipes.length" @open-saved="savedDialog.open()" />
    <MessageList
      :messages="messages"
      :loading-text="loadingText"
      :is-saved="saved.isSaved"
      @retry="retry"
      @toggle-save="saved.toggle"
    />
    <footer class="controls">
      <QuestionForm v-if="hasRecipe" :disabled="isLoading" @ask="askQuestion" @reset="startOver" />
      <IngredientForm
        v-else
        :ingredients="ingredients"
        :disabled="isLoading"
        @add="add"
        @remove="remove"
        @submit="suggestRecipe(ingredients)"
      />
    </footer>
    <SavedRecipes ref="savedDialog" :recipes="savedRecipes" @remove="saved.remove" />
  </main>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  width: min(46rem, 100%);
  height: 100dvh;
  margin: 0 auto;
  background: var(--surface);
}
.controls {
  padding: 1rem 1.25rem;
  border-top: 1px solid var(--line);
}
@media (min-width: 48rem) {
  .app {
    height: calc(100dvh - 3rem);
    margin: 1.5rem auto;
    border: 1px solid var(--line);
    border-radius: 1.25rem;
    overflow: hidden;
  }
}
</style>
