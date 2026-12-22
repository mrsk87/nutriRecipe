<script setup>
import { useTemplateRef } from 'vue'
import RichText from './RichText.vue'

defineProps({ recipes: { type: Array, required: true } })
defineEmits(['remove'])

const dialog = useTemplateRef('dialog')
defineExpose({ open: () => dialog.value.showModal() })
</script>

<template>
  <dialog ref="dialog" aria-labelledby="saved-title">
    <div class="top">
      <h2 id="saved-title">Receitas guardadas</h2>
      <button type="button" class="btn btn-quiet" @click="dialog.close()">Fechar</button>
    </div>
    <p v-if="!recipes.length" class="empty">Ainda não guardaste nenhuma receita. Usa o botão Guardar numa receita.</p>
    <details v-for="recipe in recipes" :key="recipe.content">
      <summary>{{ recipe.title }}</summary>
      <RichText :text="recipe.content" />
      <button type="button" class="btn btn-quiet" @click="$emit('remove', recipe.content)">Remover</button>
    </details>
    <p class="note">Ficam guardadas apenas neste navegador.</p>
  </dialog>
</template>

<style scoped>
dialog {
  width: min(36rem, calc(100vw - 2rem));
  max-height: 80vh;
  margin: auto;
  padding: 1.25rem;
  border: 0;
  border-radius: 1rem;
  background: var(--surface);
  color: var(--ink);
}
dialog::backdrop {
  background: rgb(20 35 28 / 45%);
}
.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}
h2 {
  font: 600 1.25rem var(--font-title);
}
details {
  padding: 0.75rem 0;
  border-top: 1px solid var(--line);
}
summary {
  cursor: pointer;
  font-weight: 600;
}
details .btn,
.rich-text {
  margin-top: 0.625rem;
}
.empty,
.note {
  color: var(--muted);
}
.note {
  margin-top: 0.75rem;
  font-size: 0.8125rem;
}
</style>
