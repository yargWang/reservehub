import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import App from '../App.vue'
import appRouter from '../router'

describe('App', () => {
  it('renders the customer layout and switches pages', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: appRouter.options.routes,
    })
    const wrapper = mount(App, {
      attachTo: document.body,
      global: {
        plugins: [router],
      },
    })

    try {
      await router.isReady()
      await flushPromises()

      expect(wrapper.find('header').exists()).toBe(true)
      expect(wrapper.find('footer').exists()).toBe(true)
      expect(wrapper.get('h1').text()).toBe('ReserveHub')
      expect(document.title).toBe('首頁 | ReserveHub')
      expect(document.activeElement).toBe(document.body)

      const skipLink = wrapper.get<HTMLAnchorElement>('a[href="#main-content"]')
      skipLink.element.focus()
      await skipLink.trigger('click')
      expect(document.activeElement).toBe(wrapper.get('main#main-content').element)

      await router.push({ name: 'restaurants' })
      await flushPromises()

      expect(wrapper.get('h1').text()).toBe('探索餐廳')
      expect(wrapper.find('header').exists()).toBe(true)
      expect(wrapper.find('footer').exists()).toBe(true)
      expect(document.title).toBe('探索餐廳 | ReserveHub')
      expect(document.activeElement).toBe(wrapper.get('main#main-content').element)

      skipLink.element.focus()
      await router.push({ query: { page: '2' } })
      await flushPromises()
      expect(document.activeElement).toBe(skipLink.element)

      await router.push({ name: 'dashboard-overview' })
      await flushPromises()
      expect(document.title).toBe('餐廳營運總覽 | ReserveHub')
      expect(document.activeElement).toBe(wrapper.get('main#main-content').element)

      await router.push({ name: 'admin-overview' })
      await flushPromises()
      expect(document.title).toBe('平台管理總覽 | ReserveHub')
      expect(document.activeElement).toBe(wrapper.get('main#main-content').element)
    } finally {
      wrapper.unmount()
    }
  })
})
