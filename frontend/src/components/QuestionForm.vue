<script setup>
import { ref } from 'vue'
import { QUICK_QUESTIONS } from '../data/messages.js'

defineProps({ disabled: { type: Boolean, default: false } })
const emit = defineEmits(['ask', 'reset'])

const text = ref('')

function submit() {
  const question = text.value.trim()
  if (!question) return
  emit('ask', question)
  text.value = ''
}
</script>

<template>
  <div class="question">
    <div class="chips">
      <button
        v-for="{ label, question } in QUICK_QUESTIONS"
        :key="label"
        type="button"
        class="chip"
        :disabled="disabled"
        @click="$emit('ask', question)"
      >
        {{ label }}
      </button>
    </div>
    <form class="field-row" @submit.prevent="submit">
      <label for="question" class="sr-only">Pergunta sobre a receita</label>
      <input id="question" v-model="text" class="field" maxlength="500" placeholder="Pergunta algo sobre a receita" />
      <button class="btn btn-primary" :disabled="disabled || !text.trim()">Enviar</button>
    </form>
    <button type="button" class="btn btn-quiet" :disabled="disabled" @click="$emit('reset')">Nova receita</button>
  </div>
</template>

<style scoped>
.question {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem;
}
</style>
