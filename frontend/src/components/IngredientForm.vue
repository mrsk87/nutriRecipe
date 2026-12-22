<script setup>
import { computed, ref } from 'vue'
import { COMMON_INGREDIENTS } from '../data/ingredients.js'

const props = defineProps({
  ingredients: { type: Array, required: true },
  disabled: { type: Boolean, default: false }
})
const emit = defineEmits(['add', 'remove', 'submit'])

const text = ref('')
const suggestions = computed(() => COMMON_INGREDIENTS.filter((name) => !props.ingredients.includes(name)))

function add() {
  text.value.split(',').forEach((name) => emit('add', name))
  text.value = ''
}
</script>

<template>
  <div class="ingredients">
    <form class="field-row" @submit.prevent="add">
      <label for="ingredient" class="sr-only">Ingrediente</label>
      <input id="ingredient" v-model="text" class="field" maxlength="80" placeholder="Ex.: 2 tomates, 300g frango" />
      <button class="btn btn-secondary" :disabled="!text.trim()">Adicionar</button>
    </form>

    <ul v-if="ingredients.length" class="chips">
      <li v-for="ingredient in ingredients" :key="ingredient">
        <button type="button" class="chip selected" :aria-label="`Remover ${ingredient}`" @click="$emit('remove', ingredient)">
          {{ ingredient }} <span aria-hidden="true">×</span>
        </button>
      </li>
    </ul>

    <div class="chips">
      <button v-for="name in suggestions" :key="name" type="button" class="chip" @click="$emit('add', name)">+ {{ name }}</button>
    </div>

    <button type="button" class="btn btn-primary" :disabled="disabled || !ingredients.length" @click="$emit('submit')">
      Encontrar receita
    </button>
  </div>
</template>

<style scoped>
.ingredients {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem;
}
.selected {
  border-color: var(--green);
  background: var(--green-soft);
}
</style>
