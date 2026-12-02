import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import App from '../App.vue'
import appRouter from '../router'

async function mountAdmin() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: appRouter.options.routes,
  })

  await router.push('/admin')
  await router.isReady()

  const wrapper = mount(App, {
    global: {
      plugins: [router],
    },
  })

  return { router, wrapper }
}

describe('Admin', () => {
  it('renders the platform overview and statistics', async () => {
    const { router, wrapper } = await mountAdmin()

    try {
      expect(router.currentRoute.value.name).toBe('admin-overview')
      expect(wrapper.get('header').text()).toContain('ReserveHub 平台管理')
      expect(wrapper.get('main h1').text()).toBe('平台總覽')

      const totals = wrapper.findAll('dl dd').map((item) => item.text().replace(/\s/g, ''))

      expect(totals).toEqual(['24間', '1,280人', '86筆', '3間'])
    } finally {
      wrapper.unmount()
    }
  })

  it('toggles the navigation and closes it on Escape or link selection', async () => {
    const { wrapper } = await mountAdmin()

    try {
      const toggle = wrapper.get('button[aria-controls="admin-sidebar"]')
      const sidebar = wrapper.get('#admin-sidebar')
      const overviewLink = sidebar.get('nav a')

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(overviewLink.attributes('aria-current')).toBe('page')
      expect(sidebar.classes()).not.toContain('management-shell__sidebar--open')

      await toggle.trigger('click')

      expect(toggle.attributes('aria-expanded')).toBe('true')
      expect(sidebar.classes()).toContain('management-shell__sidebar--open')

      await overviewLink.trigger('keydown', {
        key: 'Escape',
      })

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(sidebar.classes()).not.toContain('management-shell__sidebar--open')

      await toggle.trigger('click')

      expect(toggle.attributes('aria-expanded')).toBe('true')

      await overviewLink.trigger('click', {
        button: 0,
      })

      await flushPromises()

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(sidebar.classes()).not.toContain('management-shell__sidebar--open')
    } finally {
      wrapper.unmount()
    }
  })

  it('switches between admin, dashboard and customer layouts', async () => {
    const { router, wrapper } = await mountAdmin()

    try {
      expect(wrapper.find('.admin-layout').exists()).toBe(true)
      expect(wrapper.find('.dashboard-layout').exists()).toBe(false)

      const adminToggle = wrapper.get('button[aria-controls="admin-sidebar"]')

      await adminToggle.trigger('click')

      expect(adminToggle.attributes('aria-expanded')).toBe('true')

      await router.push({ name: 'dashboard-overview' })
      await flushPromises()

      expect(router.currentRoute.value.name).toBe('dashboard-overview')
      expect(wrapper.find('.admin-layout').exists()).toBe(false)
      expect(wrapper.find('.dashboard-layout').exists()).toBe(true)
      expect(wrapper.get('main h1').text()).toBe('營運總覽')
      expect(wrapper.get('header').text()).toContain('ReserveHub 餐廳管理')
      expect(wrapper.find('#admin-sidebar').exists()).toBe(false)

      const dashboardToggle = wrapper.get('button[aria-controls="dashboard-sidebar"]')

      expect(dashboardToggle.attributes('aria-expanded')).toBe('false')

      await dashboardToggle.trigger('click')

      expect(dashboardToggle.attributes('aria-expanded')).toBe('true')

      await router.push({ name: 'admin-overview' })
      await flushPromises()

      expect(router.currentRoute.value.name).toBe('admin-overview')
      expect(wrapper.find('.dashboard-layout').exists()).toBe(false)
      expect(wrapper.find('.admin-layout').exists()).toBe(true)
      expect(wrapper.get('main h1').text()).toBe('平台總覽')
      expect(wrapper.get('header').text()).toContain('ReserveHub 平台管理')
      expect(wrapper.find('#dashboard-sidebar').exists()).toBe(false)
      expect(wrapper.get('button[aria-controls="admin-sidebar"]').attributes('aria-expanded')).toBe(
        'false',
      )

      await wrapper.get('header a').trigger('click')
      await flushPromises()

      expect(router.currentRoute.value.name).toBe('home')
      expect(wrapper.find('.admin-layout').exists()).toBe(false)
      expect(wrapper.find('.dashboard-layout').exists()).toBe(false)
      expect(wrapper.find('.management-shell').exists()).toBe(false)
      expect(wrapper.get('h1').text()).toBe('ReserveHub')
      expect(wrapper.find('footer').exists()).toBe(true)
    } finally {
      wrapper.unmount()
    }
  })
})
