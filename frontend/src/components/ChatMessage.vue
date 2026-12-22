<script setup>
import { computed } from 'vue'
import RecipeActions from './RecipeActions.vue'
import RichText from './RichText.vue'

const RECIPE_LABELS = {
  adapted_recipe: 'Adaptada aos teus ingredientes',
  adapted_recipe_approximate: 'Aproximada: faltam alguns ingredientes'
}

const props = defineProps({
  message: { type: Object, required: true },
  saved: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false }
})
defineEmits(['retry', 'toggle-save'])

const recipeLabel = computed(() => RECIPE_LABELS[props.message.kind])
</script>

<template>
  <article class="message" :class="[message.author, message.kind]">
    <span v-if="recipeLabel" class="label">{{ recipeLabel }}</span>
    <RichText :text="message.content" />
    <RecipeActions
      v-if="recipeLabel"
      :content="message.content"
      :saved="saved"
      @toggle-save="$emit('toggle-save', $event)"
    />
    <button v-if="message.retry" type="button" class="btn btn-quiet retry" :disabled="disabled" @click="$emit('retry', message)">
      Tentar novamente
    </button>
  </article>
</template>

<style scoped>
.message {
  max-width: 85%;
  padding: 0.75rem 1rem;
  border-radius: 1rem;
  background: var(--surface-soft);
}
.user {
  align-self: flex-end;
  background: var(--green);
  color: #fff;
}
.bot {
  align-self: flex-start;
}
.adapted_recipe,
.adapted_recipe_approximate {
  max-width: 100%;
  background: var(--surface);
  border: 1px solid var(--line);
}
.error {
  background: var(--error-soft);
  color: var(--error);
}
.label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--muted);
  font-size: 0.8125rem;
}
.retry {
  margin-top: 0.75rem;
}
</style>
