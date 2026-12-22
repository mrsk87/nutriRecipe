<script setup>
import { computed } from 'vue'
import { parseRichText } from '../utils/parseRichText.js'

const props = defineProps({ text: { type: String, required: true } })
const parts = computed(() => parseRichText(props.text))
</script>

<template>
  <p class="rich-text">
    <template v-for="(part, index) in parts" :key="index">
      <strong v-if="part.bold">{{ part.text }}</strong><template v-else>{{ part.text }}</template>
    </template>
  </p>
</template>

<style scoped>
.rich-text {
  white-space: pre-line;
  overflow-wrap: anywhere;
}
</style>
