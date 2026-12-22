<script setup>
import { nextTick, useTemplateRef, watch } from 'vue'
import ChatMessage from './ChatMessage.vue'

const props = defineProps({
  messages: { type: Array, required: true },
  loadingText: { type: String, default: '' },
  isSaved: { type: Function, required: true }
})
defineEmits(['retry', 'toggle-save'])

const list = useTemplateRef('list')

watch(
  () => [props.messages.length, props.loadingText],
  async () => {
    await nextTick()
    if (list.value) list.value.scrollTop = list.value.scrollHeight
  }
)
</script>

<template>
  <section ref="list" class="messages" aria-live="polite">
    <ChatMessage
      v-for="message in messages"
      :key="message.id"
      :message="message"
      :saved="isSaved(message.content)"
      :disabled="loadingText !== ''"
      @retry="$emit('retry', $event)"
      @toggle-save="$emit('toggle-save', $event)"
    />
    <p v-if="loadingText" class="loading"><span class="spinner" aria-hidden="true" />{{ loadingText }}</p>
  </section>
</template>

<style scoped>
.messages {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 0;
  padding: 1.25rem;
  overflow-y: auto;
}
.loading {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  color: var(--muted);
}
.spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid var(--line);
  border-top-color: var(--green);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}
</style>
