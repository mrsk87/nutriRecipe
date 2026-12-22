import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import ChatMessage from '../src/components/ChatMessage.vue'

it('shows HTML from the LLM as plain text', () => {
  const wrapper = mount(ChatMessage, {
    props: { message: { id: 1, author: 'bot', content: '<img src=x onerror=alert(1)> **Arroz**' } }
  })
  expect(wrapper.find('img').exists()).toBe(false)
  expect(wrapper.find('strong').text()).toBe('Arroz')
})

it('offers save and copy only on recipes', () => {
  const buttons = (kind) => mount(ChatMessage, { props: { message: { id: 1, author: 'bot', content: 'x', kind } } }).findAll('button').length
  expect(buttons('adapted_recipe')).toBe(2)
  expect(buttons('general_response')).toBe(0)
})
