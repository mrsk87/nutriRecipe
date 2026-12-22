<script setup>
import { ref } from 'vue'

const props = defineProps({
  content: { type: String, required: true },
  saved: { type: Boolean, default: false }
})
defineEmits(['toggle-save'])

const copyLabel = ref('Copiar')

async function copy() {
  try {
    await navigator.clipboard.writeText(props.content.replaceAll('**', ''))
    copyLabel.value = 'Copiado'
  } catch {
    copyLabel.value = 'Não foi possível copiar'
  }
  setTimeout(() => (copyLabel.value = 'Copiar'), 2000)
}
</script>

<template>
  <div class="actions">
    <button type="button" class="btn btn-quiet" :aria-pressed="saved" @click="$emit('toggle-save', content)">
      {{ saved ? 'Guardada' : 'Guardar' }}
    </button>
    <button type="button" class="btn btn-quiet" @click="copy">{{ copyLabel }}</button>
  </div>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}
</style>
