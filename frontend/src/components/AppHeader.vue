<script setup>
defineProps({ savedCount: { type: Number, default: 0 } })
defineEmits(['open-saved'])
</script>

<template>
  <header class="header">
    <div>
      <h1>NutriRecipe</h1>
      <p>Receitas com o que tens em casa</p>
    </div>
    <button type="button" class="btn btn-quiet" @click="$emit('open-saved')">Guardadas ({{ savedCount }})</button>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--line);
}
h1 {
  font: 600 1.5rem/1.1 var(--font-title);
  color: var(--green);
}
p {
  color: var(--muted);
  font-size: 0.875rem;
}
</style>
