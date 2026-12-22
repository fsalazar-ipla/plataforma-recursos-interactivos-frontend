import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import { routes } from '@/router'
import App from '../App.vue'

describe('App', () => {
  it('shows the navigation and the home page', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    router.push('/')
    await router.isReady()

    const wrapper = mount(App, { global: { plugins: [router] } })

    expect(wrapper.find('nav[aria-label="Navegación principal"]').text()).toBe('Inicio')
    expect(wrapper.find('h1').text()).toBe('Plataforma de recursos interactivos')
  })
})
