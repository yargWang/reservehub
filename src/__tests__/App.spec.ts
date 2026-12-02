import { afterEach, describe, expect, it } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import App from '../App.vue'
import appRouter from '../router'

enableAutoUnmount(afterEach)

async function mountApp(path = '/') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: appRouter.options.routes,
  })
  const wrapper = mount(App, {
    attachTo: document.body,
    global: { plugins: [router] },
  })
  await router.push(path)
  await router.isReady()
  await flushPromises()
  return { router, wrapper }
}

describe('App accessibility', () => {
  it.each([
    ['/', '首頁'],
    ['/restaurants', '探索餐廳'],
    ['/demo', '作品展示'],
    ['/dashboard', '餐廳營運總覽'],
    ['/admin', '平台管理總覽'],
  ])('sets the document title and preserves initial focus on %s', async (path, title) => {
    await mountApp(path)

    expect(document.title).toBe(`${title} | ReserveHub`)
    expect(document.activeElement).toBe(document.body)
  })

  it.each(['/', '/dashboard', '/admin', '/demo'])(
    'skips to the unique main landmark on %s',
    async (path) => {
      const { wrapper } = await mountApp(path)
      const skipLink = wrapper.get('a[href="#main-content"]')
      const main = wrapper.get('main#main-content')

      expect(wrapper.findAll('#main-content')).toHaveLength(1)
      expect(main.attributes('tabindex')).toBe('-1')
      expect(skipLink.text()).toBe('跳至主要內容')
      await skipLink.trigger('click')

      expect(document.activeElement).toBe(main.element)
    },
  )

  it.each([
    ['restaurants', '探索餐廳', '探索餐廳'],
    ['dashboard-overview', '營運總覽', '餐廳營運總覽'],
    ['admin-overview', '平台總覽', '平台管理總覽'],
  ])('focuses the rendered main landmark after navigating to %s', async (name, heading, title) => {
    const { router, wrapper } = await mountApp()
    await router.push({ name })
    await flushPromises()

    expect(wrapper.get('main h1').text()).toBe(heading)
    expect(document.title).toBe(`${title} | ReserveHub`)
    expect(document.activeElement).toBe(wrapper.get('main#main-content').element)
  })

  it('opens the demo from the customer home and focuses its main landmark', async () => {
    const { router, wrapper } = await mountApp()
    await wrapper.get('main a[href="/demo"]').trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.name).toBe('demo')
    expect(document.title).toBe('作品展示 | ReserveHub')
    expect(wrapper.get('main h1').text()).toBe('ReserveHub')
    expect(document.activeElement).toBe(wrapper.get('main#main-content').element)
  })

  it.each([
    ['/', 'home', '顧客前台'],
    ['/dashboard', 'dashboard-overview', '餐廳營運後台'],
    ['/admin', 'admin-overview', '平台管理後台'],
  ])(
    'launches %s from the demo and moves focus to its main landmark',
    async (path, name, label) => {
      const { router, wrapper } = await mountApp('/demo')
      const link = wrapper.get(`nav[aria-labelledby="demo-areas"] a[href="${path}"]`)
      expect(link.text()).toBe(label)
      await link.trigger('click')
      await flushPromises()

      expect(router.currentRoute.value.name).toBe(name)
      expect(document.activeElement).toBe(wrapper.get('main#main-content').element)
    },
  )

  it('preserves keyboard focus on query-only navigation', async () => {
    const { router, wrapper } = await mountApp('/restaurants')
    const skipLink = wrapper.get<HTMLAnchorElement>('a[href="#main-content"]')
    skipLink.element.focus()
    await router.push({ query: { page: '2' } })

    expect(router.currentRoute.value.fullPath).toBe('/restaurants?page=2')
    expect(document.activeElement).toBe(skipLink.element)
  })
})
